"""Small Windows desktop shell for the Iuna game, served from the bundled files."""

from __future__ import annotations

import ctypes
import os
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import webview


APP_TITLE = "Iuna — Guardiã da Baleia Franca"
BACKGROUND = "#142f35"
APP_PORT = 45731


class QuietFileHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, directory: str, **kwargs):
        super().__init__(*args, directory=directory, **kwargs)

    def log_message(self, _format: str, *_args) -> None:
        pass


def bundled_game_directory() -> Path:
    bundle_root = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent.parent))
    if getattr(sys, "frozen", False):
        return bundle_root / "game"
    return bundle_root / "dist"


def show_error(message: str) -> None:
    if sys.platform == "win32":
        ctypes.windll.user32.MessageBoxW(None, message, APP_TITLE, 0x10)
    else:
        print(message, file=sys.stderr)


def main() -> int:
    game_dir = bundled_game_directory()
    if not (game_dir / "index.html").is_file():
        show_error(
            "Os arquivos do jogo não foram encontrados.\n\n"
            "Execute desktop\\build.ps1 para gerar o aplicativo completo."
        )
        return 1

    handler = lambda *args, **kwargs: QuietFileHandler(  # noqa: E731
        *args, directory=str(game_dir), **kwargs
    )
    try:
        server = ThreadingHTTPServer(("127.0.0.1", APP_PORT), handler)
    except OSError as error:
        show_error(f"A porta local {APP_PORT} está ocupada. Feche outra instância do Iuna e tente novamente.\n\n{error}")
        return 1
    server.daemon_threads = True
    server_thread = threading.Thread(target=server.serve_forever, name="Iuna local game server", daemon=True)
    server_thread.start()

    profile_dir = Path(os.environ.get("LOCALAPPDATA", Path.home())) / "Iuna" / "WebView"
    profile_dir.mkdir(parents=True, exist_ok=True)
    url = f"http://127.0.0.1:{server.server_port}/"

    try:
        webview.create_window(
            APP_TITLE,
            url,
            width=1280,
            height=800,
            min_size=(960, 600),
            background_color=BACKGROUND,
            text_select=False,
        )
        webview.start(gui="edgechromium", debug=False, private_mode=False, storage_path=str(profile_dir))
    except Exception as error:  # Surface missing WebView2 or other startup errors to the player.
        show_error(
            "O Iuna não conseguiu abrir a janela do aplicativo.\n\n"
            "Verifique se o Microsoft Edge WebView2 Runtime está instalado e tente novamente.\n\n"
            f"Detalhe: {error}"
        )
        return 1
    finally:
        server.shutdown()
        server.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
