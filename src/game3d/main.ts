import { ArcRotateCamera } from '@babylonjs/core/Cameras/arcRotateCamera.js';
import { ArcRotateCameraPointersInput } from '@babylonjs/core/Cameras/Inputs/arcRotateCameraPointersInput.js';
import { Color3, Color4 } from '@babylonjs/core/Maths/math.color.js';
import { DirectionalLight } from '@babylonjs/core/Lights/directionalLight.js';
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture.js';
import { Texture } from '@babylonjs/core/Materials/Textures/texture.js';
import { HDRCubeTexture } from '@babylonjs/core/Materials/Textures/hdrCubeTexture.js';
import { createRenderer, type RendererBackend } from './renderer.js';
import { HemisphericLight } from '@babylonjs/core/Lights/hemisphericLight.js';
import { MeshBuilder } from '@babylonjs/core/Meshes/meshBuilder.js';
import { Quaternion, Vector2, Vector3 } from '@babylonjs/core/Maths/math.vector.js';
import { Space } from '@babylonjs/core/Maths/math.axis.js';
import { Scalar } from '@babylonjs/core/Maths/math.scalar.js';
import { Scene } from '@babylonjs/core/scene.js';
import { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator.js';
import { StandardMaterial } from '@babylonjs/core/Materials/standardMaterial.js';
import { ImageProcessingConfiguration } from '@babylonjs/core/Materials/imageProcessingConfiguration.js';
import type { PBRMaterial as PBRMaterialType } from '@babylonjs/core/Materials/PBR/pbrMaterial.js';
import { Material } from '@babylonjs/core/Materials/material.js';
import { TransformNode } from '@babylonjs/core/Meshes/transformNode.js';
import { Mesh } from '@babylonjs/core/Meshes/mesh.js';
import { InstancedMesh } from '@babylonjs/core/Meshes/instancedMesh.js';
import { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh.js';
import { SceneLoader } from '@babylonjs/core/Loading/sceneLoader.js';
import { AnimationGroup } from '@babylonjs/core/Animations/animationGroup.js';
import { Animation } from '@babylonjs/core/Animations/animation.js';
import { Bone } from '@babylonjs/core/Bones/bone.js';
import { Skeleton } from '@babylonjs/core/Bones/skeleton.js';
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer.js';
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData.js';
import { WaterMaterial } from '@babylonjs/materials/water/waterMaterial.js';
import { SkyMaterial } from '@babylonjs/materials/sky/skyMaterial.js';
import { DefaultRenderingPipeline } from '@babylonjs/core/PostProcesses/RenderPipeline/Pipelines/defaultRenderingPipeline.js';
import { clampQuality, graphicsPresets, recommendedQuality, stepQuality, type QualityLevel, type QualityMode } from './graphics.js';
import { coastalElevation } from './coastal-terrain.js';
import './style.css';
import './minimap.css';

async function startGame(){
type Source={label:string;url:string};
type Entry={id:string;name:string;latin:string;habitat:string;about:string;position:Vector3;kind:'guide'|'flora'|'fauna'|'lookout'|'beach';image?:string;photoCredit?:string;photoUrl?:string;sources?:Source[];editorialNote?:string};
const planUrl='https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/marinho/lista-de-ucs/apa-da-baleia-franca/arquivos/plano_de_manejo_apa_da_baleia_franca.pdf';
const icmbioUrl='https://www.gov.br/icmbio/pt-br/assuntos/unidade-de-conservacao/unidades-de-biomas/marinho/lista-de-ucs/apa-da-baleia-franca';
const entries:Entry[]=[
 {id:'guide',name:'Marina, guia ambiental',latin:'',habitat:'Enseada do Vento',about:'Bem-vinda, Iuna. Vamos conhecer a costa com cuidado. Observe as plantas sem colhê-las, mantenha distância dos animais e use as trilhas. Nossa primeira parada fica junto à palmeira de butiá.',position:new Vector3(39,0,9),kind:'guide'},
 {id:'butia',name:'Butiá-da-praia',latin:'Butia catarinensis',habitat:'Ambientes costeiros arenosos do Sul do Brasil; consulte fontes botânicas para a distribuição atualizada.',about:'Palmeira nativa das formações costeiras. Seus frutos alimentam a fauna e fazem parte da cultura regional. Observe sem retirar frutos ou danificar a planta.',position:new Vector3(34,0,-36),kind:'flora',image:'assets/wildlife/butia-catarinensis.webp',photoCredit:'João Gava Just · CC BY-NC',photoUrl:'https://www.inaturalist.org/photos/28437371',sources:[{label:'ICMBio — Plano de Manejo, Anexo I, parte 6: Vegetação e flora',url:planUrl},{label:'Flora e Funga do Brasil — Jardim Botânico do Rio de Janeiro',url:'https://floradobrasil.jbrj.gov.br/'}],editorialNote:'A fotografia e o habitat são referências educativas; não comprovam que esta espécie esteja neste ponto do cenário ou em uma parcela específica da APA.'},
 {id:'beach',name:'Praia e restinga',latin:'',habitat:'Ecossistema costeiro da APA da Baleia Franca.',about:'A vegetação de restinga protege o solo arenoso e oferece abrigo à fauna. Na natureza, use trilhas e acessos oficialmente autorizados; não atravesse áreas sinalizadas ou dunas vegetadas.',position:new Vector3(55,0,1),kind:'beach',sources:[{label:'ICMBio — Plano de Manejo, Anexo I, parte 6: Vegetação e flora',url:planUrl},{label:'ICMBio — APA da Baleia Franca e documentos de gestão',url:icmbioUrl}],editorialNote:'A costa e a trilha jogáveis são uma cena didática; não indicam acesso público, trilha oficial ou limite de zoneamento.'},
 {id:'whale',name:'Mirante das baleias',latin:'Eubalaena australis',habitat:'Águas costeiras do Sul do Brasil.',about:'A baleia-franca-austral é um dos valores de conservação da APA. Esta cena é uma simulação educativa, não um avistamento, ponto de ocorrência ou previsão sazonal. Observe animais reais a partir de locais autorizados e mantenha distância.',position:new Vector3(73,0,48),kind:'lookout',image:'assets/wildlife/baleia-franca-austral.webp',photoCredit:'martinmoscovich · CC BY-NC',photoUrl:'https://www.inaturalist.org/photos/416621528',sources:[{label:'ICMBio — Plano de Manejo, Anexo I, parte 8: Baleia Franca Austral',url:planUrl},{label:'ICMBio — APA da Baleia Franca',url:icmbioUrl}],editorialNote:'O modelo 3D não representa um registro real. A foto é uma referência da espécie e não está georreferenciada ao cenário.'},
 {id:'lizard',name:'Lagarto-de-Imbituba',latin:'Tropidurus imbituba',habitat:'Afloramentos rochosos costeiros associados a Imbituba.',about:'Pequeno lagarto ligado aos costões rochosos. A cena o mostra sobre pedras, seu habitat representativo. Observe sem tocar, capturar ou perseguir.',position:new Vector3(62,0,20),kind:'fauna',image:'assets/wildlife/tropidurus-imbituba.webp',photoCredit:'Fernando Farias · CC BY-NC',photoUrl:'https://www.inaturalist.org/photos/28773503',sources:[{label:'Kunz & Borges-Martins (2013) — descrição taxonômica, via registro de táxon do iNaturalist',url:'https://www.inaturalist.org/taxa/540268'},{label:'IUCN Red List — avaliação global de Tropidurus imbituba',url:'https://www.iucnredlist.org/species/49845586/154324257'}],editorialNote:'As referências taxonômicas não confirmam a presença neste ponto do mapa. O encontro é ilustrativo e não é um dado de campo.'},
 {id:'tuco',name:'Tuco-tuco-das-dunas',latin:'Ctenomys minutus',habitat:'Dunas costeiras do sul de Santa Catarina e do Rio Grande do Sul.',about:'Roedor subterrâneo que escava galerias em solos arenosos. O ponto de missão representa o setor sul em escala didática. Não cave, pise sobre tocas nem tente localizar animais reais.',position:new Vector3(33,0,-82),kind:'fauna',image:'assets/wildlife/tuco-tuco-das-dunas.webp',photoCredit:'isabelcoradigomes · CC BY-NC',photoUrl:'https://www.inaturalist.org/photos/397468337',sources:[{label:'GBIF — registro em Jaguaruna, SC, conjunto Dados de Pesquisa SISBio/ICMBio',url:'https://www.gbif.org/occurrence/6510768807'},{label:'ICMBio — Plano de Manejo, Anexo I, parte 16: Fauna terrestre',url:planUrl}],editorialNote:'O registro regional citado não valida uma coordenada dentro da APA. A presença e os limites de distribuição devem ser confirmados com pesquisa local.'},
];
const missionOrder=['guide','butia','beach','whale','tuco'];
const missionNames:Record<string,string>={guide:'Conheça a enseada',butia:'Vida na restinga',beach:'Praia sem deixar rastros',whale:'Observação responsável',tuco:'Dunas do setor sul'};
const storageKey='iuna-3d-fieldbook-v1';
let saved:{discovered:string[];completed:string[]}={discovered:[],completed:[]};
try{const s=JSON.parse(localStorage.getItem(storageKey)||'{}');saved.discovered=Array.isArray(s.discovered)?s.discovered:[];saved.completed=Array.isArray(s.completed)?s.completed:[]}catch{}
const canvas=document.querySelector<HTMLCanvasElement>('#renderCanvas')!;
const assetBase=canvas.dataset.assetBase||'/';
const assetUrl=(path:string)=>assetBase+path.replace(/^\//,'');
const qualitySelect=document.querySelector<HTMLSelectElement>('#graphics-quality')!;
const qualityStatus=document.querySelector<HTMLElement>('#graphics-status')!;
const qualityBadge=document.querySelector<HTMLElement>('#graphics-active')!;
const lowPowerDevice=matchMedia('(pointer: coarse)').matches||(navigator.hardwareConcurrency||8)<=4;
const qualityKey='iuna-3d-quality-v2';
const preferredQuality=recommendedQuality(lowPowerDevice);
let qualityMode:QualityMode=preferredQuality;try{const savedQuality=localStorage.getItem(qualityKey),legacyQuality=localStorage.getItem('iuna-3d-quality-v1'),candidate=savedQuality||(legacyQuality&&legacyQuality!=='auto'?legacyQuality:null);if(candidate&&(['auto','economic','low','medium','high','ultra'] as string[]).includes(candidate))qualityMode=candidate as QualityMode}catch{}
let currentQuality:QualityLevel=qualityMode==='auto'?preferredQuality:qualityMode;
let pbrMeadow:PBRMaterialType|null=null,pbrSand:PBRMaterialType|null=null,pbrWet:PBRMaterialType|null=null,pbrGranite:PBRMaterialType|null=null;
const {engine,backend:rendererBackend}=await createRenderer(canvas);
const scene=new Scene(engine);scene.clearColor=new Color4(.43,.64,.67,1);scene.collisionsEnabled=false;scene.fogMode=Scene.FOGMODE_EXP2;scene.fogDensity=.0007;scene.fogColor=new Color3(.56,.7,.7);scene.imageProcessingConfiguration.toneMappingEnabled=true;scene.imageProcessingConfiguration.toneMappingType=ImageProcessingConfiguration.TONEMAPPING_ACES;scene.imageProcessingConfiguration.exposure=1.12;scene.imageProcessingConfiguration.contrast=1.08;
const camera=new ArcRotateCamera('camera',Math.PI,1.2,14,new Vector3(-14,1,0),scene);camera.lowerRadiusLimit=9;camera.upperRadiusLimit=30;camera.wheelPrecision=45;camera.panningSensibility=0;camera.attachControl(canvas,true);const cameraPointerInput=camera.inputs.attached.pointers;if(cameraPointerInput instanceof ArcRotateCameraPointersInput){cameraPointerInput.angularSensibilityX=720;cameraPointerInput.angularSensibilityY=720;cameraPointerInput.useNaturalPinchZoom=true}
const sky=new HemisphericLight('sky fill',new Vector3(-.25,1,-.3),scene);sky.intensity=.76;sky.diffuse=new Color3(.78,.88,.95);sky.groundColor=new Color3(.31,.34,.28);
const sun=new DirectionalLight('coastal sun',new Vector3(-.5,-1,.35),scene);sun.position=new Vector3(55,85,-55);sun.intensity=1.55;sun.diffuse=new Color3(1,.93,.82);sun.specular=new Color3(.74,.82,.9);
const skyDome=MeshBuilder.CreateSphere('Procedural southern coast sky',{diameter:1200,segments:32},scene);const skyMaterial=new SkyMaterial('Atmospheric coastal sky',scene);skyMaterial.backFaceCulling=false;skyMaterial.turbidity=9;skyMaterial.luminance=.82;skyMaterial.rayleigh=1.6;skyMaterial.mieCoefficient=.004;skyMaterial.mieDirectionalG=.82;skyMaterial.useSunPosition=true;skyMaterial.sunPosition=sun.position.clone();skyDome.material=skyMaterial;skyDome.infiniteDistance=true;skyDome.isPickable=false;
let coastalEnvironment:HDRCubeTexture|null=null;
function loadCoastalEnvironment(){if(coastalEnvironment)return;try{coastalEnvironment=new HDRCubeTexture(assetUrl('assets/environments/coastal-sunrise-1k.hdr'),scene,256,false,true,false,true,()=>{scene.environmentTexture=coastalEnvironment;scene.environmentIntensity=graphicsPresets[currentQuality].environmentIntensity},(message)=>{console.warn('Iluminação ambiente HDR indisponível; mantendo o céu procedural.',message);coastalEnvironment?.dispose();coastalEnvironment=null})}catch(error){console.warn('Iluminação ambiente HDR indisponível; mantendo o céu procedural.',error);coastalEnvironment=null}}
const mat=(name:string,color:Color3)=>{const m=new StandardMaterial(name,scene);m.diffuseColor=color;m.specularColor=new Color3(.1,.1,.1);return m};
const M={grass:mat('Restinga grass',new Color3(.38,.48,.32)),leaf:mat('Dark foliage',new Color3(.18,.33,.22)),leaf2:mat('Young leaves',new Color3(.36,.5,.28)),forest:mat('Atlantic forest',new Color3(.15,.29,.24)),sand:mat('Warm coast sand',new Color3(.78,.66,.47)),lightSand:mat('Sunlit trail',new Color3(.45,.34,.24)),water:mat('Atlantic water',new Color3(.1,.39,.43)),shallow:mat('Shallow turquoise',new Color3(.25,.59,.59)),rock:mat('Weathered granite',new Color3(.34,.36,.32)),stone:mat('Sunlit granite',new Color3(.51,.51,.43)),bark:mat('Native tree bark',new Color3(.36,.24,.15)),wood:mat('Coastal timber',new Color3(.44,.34,.23)),cream:mat('Limewashed cottage',new Color3(.88,.8,.62)),roof:mat('Terracotta roof',new Color3(.55,.29,.2)),cloth:mat('Iuna field jacket',new Color3(.17,.37,.3)),trouser:mat('Iuna sand-colored field trousers',new Color3(.67,.55,.38)),gold:mat('Saffron scarf',new Color3(.79,.59,.28)),skin:mat('Warm skin',new Color3(.66,.4,.27)),hair:mat('Chestnut hair',new Color3(.18,.12,.09)),boot:mat('Trail boots',new Color3(.26,.21,.16)),foam:mat('Ocean foam',new Color3(.82,.88,.76)),fruit:mat('Butia fruit',new Color3(.91,.48,.18)),coral:mat('Terracotta hair ribbons',new Color3(.76,.36,.27))};
function box(name:string,p:Vector3,d:Vector3,m:StandardMaterial,parent?:TransformNode){const o=MeshBuilder.CreateBox(name,{width:d.x,height:d.y,depth:d.z},scene);o.position.copyFrom(p);o.material=m;if(parent)o.parent=parent;return o}
const instancedOrganicNames=new Set(['Faceted native foliage','Layered araucaria canopy','Long coastal restinga leaves','Layered sea-worn granite','Imbituba rocky shore outcrop']);const foliageTemplates=new Map<string,Mesh>();
function sphere(name:string,p:Vector3,d:Vector3,m:Material,parent?:TransformNode,n=9):Mesh|InstancedMesh{if(instancedOrganicNames.has(name)){const key=name+'-'+m.uniqueId+'-'+n;let source=foliageTemplates.get(key);if(source){const instance=source.createInstance(name);instance.scaling.copyFrom(d);instance.position.copyFrom(p);if(parent)instance.parent=parent;return instance}source=MeshBuilder.CreateIcoSphere(name,{radius:.5,subdivisions:2},scene);const positions=source.getVerticesData(VertexBuffer.PositionKind),indices=source.getIndices();if(positions&&indices){const rock=name.includes('granite')||name.includes('outcrop');for(let i=0;i<positions.length;i+=3){const x=positions[i],y=positions[i+1],z=positions[i+2],noise=Math.sin(x*31+y*19+z*27)*.055+Math.sin(x*13-z*21)*.035,radial=rock?1+noise*2:1+noise;positions[i]*=radial;positions[i+1]*=radial*(rock?1:.92+Math.sin(x*17+z*9)*.1);positions[i+2]*=radial}const normals:number[]=[];VertexData.ComputeNormals(positions,indices,normals);source.updateVerticesData(VertexBuffer.PositionKind,positions);source.updateVerticesData(VertexBuffer.NormalKind,normals)}source.position.copyFrom(p);source.scaling.copyFrom(d);source.material=m;if(parent)source.parent=parent;foliageTemplates.set(key,source);return source}const o=MeshBuilder.CreateSphere(name,{diameter:1,segments:n},scene);o.scaling.copyFrom(d);o.position.copyFrom(p);o.material=m;if(parent)o.parent=parent;return o}
function cyl(name:string,p:Vector3,h:number,top:number,bottom:number,m:StandardMaterial,parent?:TransformNode,n=9){const o=MeshBuilder.CreateCylinder(name,{height:h,diameterTop:top,diameterBottom:bottom,tessellation:n},scene);o.position.copyFrom(p);o.material=m;if(parent)o.parent=parent;return o}
function cap(name:string,p:Vector3,h:number,r:number,m:StandardMaterial,parent?:TransformNode){const o=MeshBuilder.CreateCapsule(name,{height:h,radius:r,tessellation:8,subdivisions:2},scene);o.position.copyFrom(p);o.material=m;if(parent)o.parent=parent;return o}
const tex=new DynamicTexture('hand-painted grass',{width:256,height:256},scene,false),ctx=tex.getContext();ctx.fillStyle='#71805a';ctx.fillRect(0,0,256,256);let seed=91;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};for(let i=0;i<2400;i++){ctx.globalAlpha=.12+rnd()*.2;ctx.fillStyle=['#607451','#899268','#9b976b','#526a50'][Math.floor(rnd()*4)];ctx.fillRect(rnd()*256,rnd()*256,1+rnd()*3,1+rnd()*2)}ctx.globalAlpha=1;tex.update(false);tex.wrapU=tex.wrapV=1;
const sandTex=new DynamicTexture('Fine coastal sand and wind ripples',{width:256,height:256},scene,false),sandCtx=sandTex.getContext();sandCtx.fillStyle='#bda77e';sandCtx.fillRect(0,0,256,256);for(let i=0;i<3600;i++){sandCtx.globalAlpha=.08+rnd()*.2;sandCtx.fillStyle=i%3?'#f1dfb6':'#78684d';sandCtx.fillRect(rnd()*256,rnd()*256,1+rnd()*2,1+rnd()*2)}sandCtx.globalAlpha=1;for(let i=0;i<22;i++){const y=i*12;sandCtx.beginPath();sandCtx.moveTo(0,y);for(let x=0;x<=256;x+=16)sandCtx.lineTo(x,y+Math.sin(x*.045+i*.7)*2.2);sandCtx.strokeStyle=i%2?'#ead8b2':'#998564';sandCtx.globalAlpha=.12;sandCtx.lineWidth=1;sandCtx.stroke()}sandCtx.globalAlpha=1;sandTex.update(false);sandTex.wrapU=sandTex.wrapV=1;sandTex.uScale=8;sandTex.vScale=42;M.sand.diffuseTexture=sandTex;M.sand.specularColor=Color3.Black();
const rockTex=new DynamicTexture('Weathered coastal stone grain',{width:192,height:192},scene,false),rockCtx=rockTex.getContext() as CanvasRenderingContext2D;rockCtx.fillStyle='#77766b';rockCtx.fillRect(0,0,192,192);for(let i=0;i<2600;i++){rockCtx.globalAlpha=.08+rnd()*.25;rockCtx.fillStyle=['#dbd0b2','#323a36','#a4a08b','#5b6b64'][Math.floor(rnd()*4)];const r=1+rnd()*4;rockCtx.beginPath();rockCtx.ellipse(rnd()*192,rnd()*192,r,r*.55,rnd()*3,0,Math.PI*2);rockCtx.fill()}rockCtx.globalAlpha=1;rockTex.update(false);rockTex.wrapU=rockTex.wrapV=1;rockTex.uScale=3;rockTex.vScale=3;M.rock.diffuseTexture=rockTex;M.stone.diffuseTexture=rockTex;M.rock.specularColor=Color3.Black();M.stone.specularColor=Color3.Black();
const coastSurfaces={
 meadow:{file:'restinga',u:20,v:26,material:M.grass},
 dry:{file:'areia-seca',u:8,v:42,material:M.sand},
 wet:{file:'areia-umida',u:2,v:36,material:M.shallow},
 granite:{file:'granito-costeiro',u:3,v:3,material:M.rock},
} as const;
const coastMaps:Record<keyof typeof coastSurfaces,{base?:Texture;normal?:Texture;roughness?:Texture}>={meadow:{},dry:{},wet:{},granite:{}};
function loadCoastMap(surface:keyof typeof coastSurfaces,kind:'basecolor'|'normal'|'roughness'){
 const settings=coastSurfaces[surface],path=assetUrl(`assets/materials/coastal/${settings.file}-${kind}.jpg`);let loaded:Texture;
 loaded=new Texture(path,scene,false,false,Texture.TRILINEAR_SAMPLINGMODE,()=>{
  loaded.uScale=settings.u;loaded.vScale=settings.v;loaded.wrapU=loaded.wrapV=1;
  if(kind!=='basecolor')loaded.gammaSpace=false;coastMaps[surface][kind==='basecolor'?'base':kind]=loaded;
  if(kind==='basecolor')settings.material.diffuseTexture=loaded;
  if(kind==='normal'){settings.material.bumpTexture=loaded;settings.material.bumpTexture.level=.42}
  const pbr=surface==='meadow'?pbrMeadow:surface==='dry'?pbrSand:surface==='wet'?pbrWet:pbrGranite;
  if(pbr){if(kind==='basecolor')pbr.albedoTexture=loaded;else if(kind==='normal'){pbr.bumpTexture=loaded;pbr.bumpTexture.level=.52}else{pbr.metallicTexture=loaded;pbr.useMetallnessFromMetallicTextureBlue=false;pbr.useRoughnessFromMetallicTextureGreen=true}}
  applyCoastalMaterialProfile();
 },()=>console.warn(`Textura costeira indisponível; usando material procedural: ${path}`));
}
for(const surface of Object.keys(coastSurfaces) as (keyof typeof coastSurfaces)[]){loadCoastMap(surface,'basecolor')}
let coastDetailMapsRequested=false;
function loadCoastalDetailMaps(){if(coastDetailMapsRequested)return;coastDetailMapsRequested=true;for(const surface of Object.keys(coastSurfaces) as (keyof typeof coastSurfaces)[]){loadCoastMap(surface,'normal');loadCoastMap(surface,'roughness')}}
const meadow=mat('Textured restinga meadow',new Color3(.84,.84,.84));meadow.diffuseTexture=tex;tex.uScale=23;tex.vScale=27;meadow.specularColor=Color3.Black();
function sculptTerrain(mesh:Mesh){const positions=mesh.getVerticesData(VertexBuffer.PositionKind),indices=mesh.getIndices();if(!positions||!indices)return;for(let i=0;i<positions.length;i+=3){const x=mesh.position.x+positions[i],z=mesh.position.z+positions[i+2];positions[i+1]=coastalElevation(x,z)-mesh.position.y}const normals:number[]=[];VertexData.ComputeNormals(positions,indices,normals);mesh.updateVerticesData(VertexBuffer.PositionKind,positions);mesh.updateVerticesData(VertexBuffer.NormalKind,normals);mesh.refreshBoundingInfo(true)}
function shorelineAt(z:number){return 75.2+Math.sin(z*.023+1.1)*4.8+Math.sin(z*.061)*1.7}
function sculptOceanEdge(mesh:Mesh,width:number){const positions=mesh.getVerticesData(VertexBuffer.PositionKind),indices=mesh.getIndices();if(!positions||!indices)return;for(let i=0;i<positions.length;i+=3){const u=(positions[i]+width*.5)/width,z=mesh.position.z+positions[i+2],coast=shorelineAt(z)-.35,outer=mesh.position.x+width*.5,x=coast+u*(outer-coast);positions[i]=x-mesh.position.x}const normals:number[]=[];VertexData.ComputeNormals(positions,indices,normals);mesh.updateVerticesData(VertexBuffer.PositionKind,positions);mesh.updateVerticesData(VertexBuffer.NormalKind,normals);mesh.refreshBoundingInfo(true)}
function sculptBeachEdge(mesh:Mesh,width:number){const positions=mesh.getVerticesData(VertexBuffer.PositionKind),indices=mesh.getIndices();if(!positions||!indices)return;for(let i=0;i<positions.length;i+=3){const u=(positions[i]+width*.5)/width,z=mesh.position.z+positions[i+2],shoreward=50.5+Math.sin(z*.028)*4.1+Math.sin(z*.073+.8)*1.3,seaward=shorelineAt(z),x=shoreward+u*(seaward-shoreward);positions[i]=x-mesh.position.x;positions[i+1]=coastalElevation(x,z)-mesh.position.y+.035}const normals:number[]=[];VertexData.ComputeNormals(positions,indices,normals);mesh.updateVerticesData(VertexBuffer.PositionKind,positions);mesh.updateVerticesData(VertexBuffer.NormalKind,normals);mesh.refreshBoundingInfo(true)}
const ground=MeshBuilder.CreateGround('open coastal meadow',{width:190,height:260,subdivisions:144,updatable:true},scene);ground.position.y=-.15;ground.material=meadow;sculptTerrain(ground);
const beach=MeshBuilder.CreateGround('golden beach',{width:28,height:260,subdivisions:128,updatable:true},scene);beach.position.set(63,-.08,0);beach.material=M.sand;sculptBeachEdge(beach,28);
const sea=MeshBuilder.CreateGround('open ocean',{width:142,height:280,subdivisions:48,updatable:true},scene);sea.position.set(145,-.28,0);sculptOceanEdge(sea,142);sea.material=M.water;
const shallows=MeshBuilder.CreateGround('turquoise shallows',{width:5,height:256,subdivisions:64,updatable:true},scene);shallows.position.set(77,-.2,0);shallows.material=M.shallow;sculptTerrain(shallows);
function oceanNormals(){const n=new DynamicTexture('Procedural ocean normal detail',{width:256,height:256},scene,false),c=n.getContext() as CanvasRenderingContext2D,data=c.createImageData(256,256);for(let y=0;y<256;y++)for(let x=0;x<256;x++){const u=x/256*Math.PI*8,v=y/256*Math.PI*8,dx=.22*Math.cos(u)*Math.cos(v)+.1*Math.cos(u+v)*Math.cos(2*v),dy=-.22*Math.sin(u)*Math.sin(v)+.1*(Math.cos(u+v)*Math.cos(2*v)-2*Math.sin(u+v)*Math.sin(2*v)),len=Math.hypot(dx,dy,1),i=(y*256+x)*4;data.data[i]=Math.round((.5-dx/len*.5)*255);data.data[i+1]=Math.round((.5-dy/len*.5)*255);data.data[i+2]=Math.round((.5+1/len*.5)*255);data.data[i+3]=255}c.putImageData(data,0,0);n.update(false);n.gammaSpace=false;n.wrapU=n.wrapV=1;return n}
const waterNormal=oceanNormals(),oceanMaterial=new WaterMaterial('Reflective Atlantic coastal water',scene,new Vector2(384,384));oceanMaterial.bumpTexture=waterNormal;oceanMaterial.windForce=.68;oceanMaterial.windDirection=new Vector2(.8,.35);oceanMaterial.waveHeight=.045;oceanMaterial.waveLength=.38;oceanMaterial.waveSpeed=.2;oceanMaterial.waveCount=2;oceanMaterial.bumpHeight=.11;oceanMaterial.waterColor=new Color3(.035,.23,.28);oceanMaterial.colorBlendFactor=.22;oceanMaterial.waterColor2=new Color3(.18,.47,.5);oceanMaterial.colorBlendFactor2=.24;oceanMaterial.specularPower=96;oceanMaterial.addToRenderList(skyDome);oceanMaterial.addToRenderList(ground);oceanMaterial.addToRenderList(beach);oceanMaterial.addToRenderList(shallows);sea.material=oceanMaterial;
for(let i=0;i<64;i++){const z=-126+i*4, x=shorelineAt(z)-.4,f=MeshBuilder.CreateGround('shore foam', {width:1.1+(i%4)*.35,height:.17+(i%3)*.04},scene);f.position.set(x,coastalElevation(x,z)+.025,z);f.rotation.y=(i%2?.12:-.15);f.material=M.foam;f.visibility=.34+(i%3)*.08}
function trail(pts:Vector3[],w:number,material:StandardMaterial,label:string){const raised=pts.map(p=>new Vector3(p.x,coastalElevation(p.x,p.z)+.025,p.z));for(let i=0;i<raised.length-1;i++){const a=raised[i],b=raised[i+1],d=b.subtract(a),s=new Vector3(-d.z,0,d.x).normalize().scale(w/2),mesh=MeshBuilder.CreateRibbon(label,{pathArray:[[a.subtract(s),b.subtract(s)],[a.add(s),b.add(s)]],sideOrientation:Mesh.DOUBLESIDE},scene);mesh.material=material}}
trail([new Vector3(-20,0,-2),new Vector3(1,0,2),new Vector3(22,0,8),new Vector3(46,0,14),new Vector3(58,0,31),new Vector3(50,0,49),new Vector3(28,0,70)],1.25,M.lightSand,'Lookout trail');trail([new Vector3(-2,0,-4),new Vector3(10,0,-27),new Vector3(27,0,-46),new Vector3(42,0,-70),new Vector3(33,0,-91)],1.2,M.lightSand,'Dune trail');
const shadows=new ShadowGenerator(lowPowerDevice?768:1536,sun);shadows.useBlurExponentialShadowMap=true;shadows.blurKernel=lowPowerDevice?12:22;shadows.bias=.0006;shadows.normalBias=.025;shadows.darkness=.24;ground.receiveShadows=true;beach.receiveShadows=true;
let renderingPipeline:DefaultRenderingPipeline|null=null;
try{renderingPipeline=new DefaultRenderingPipeline('Iuna coastal image pipeline',true,scene,[camera]);renderingPipeline.bloomWeight=.1;renderingPipeline.bloomThreshold=.86;renderingPipeline.bloomKernel=48}catch(error){console.warn('Pós-processamento indisponível; usando renderização direta.',error)}
const qualityLimits={minimum:'economic' as QualityLevel,maximum:'ultra' as QualityLevel};
const adaptiveMaximum=(lowPowerDevice?'medium':'ultra') as QualityLevel;
let applyVegetationQuality:(level:QualityLevel)=>void=()=>{};
function applyQuality(level:QualityLevel,automatic=false){
 currentQuality=clampQuality(level,qualityLimits.minimum,automatic?adaptiveMaximum:qualityLimits.maximum);const preset=graphicsPresets[currentQuality];
 if(['medium','high','ultra'].includes(currentQuality))loadCoastalEnvironment();
 engine.setHardwareScalingLevel(preset.hardwareScale);sun.shadowEnabled=preset.shadows;shadows.blurKernel=Math.max(1,preset.shadowBlur);oceanMaterial.enableRenderTargets(preset.waterReflections);oceanMaterial.windForce=preset.waterWind;oceanMaterial.waveHeight=preset.waveHeight;oceanMaterial.bumpHeight=preset.bumpHeight;scene.fogDensity=preset.fogDensity;scene.environmentIntensity=preset.environmentIntensity;applyVegetationQuality(currentQuality);
 if(renderingPipeline){renderingPipeline.fxaaEnabled=preset.fxaa;renderingPipeline.bloomEnabled=preset.bloom;renderingPipeline.bloomWeight=currentQuality==='ultra' ? 0.16 : currentQuality==='high' ? 0.12 : 0.08}
 if(['medium','high','ultra'].includes(currentQuality))void upgradeCoastalPbr();
 applyCoastalMaterialProfile();
 qualityBadge.textContent=(automatic?'AUTO · ':'')+preset.label.toLocaleUpperCase('pt-BR');
 qualityStatus.textContent=rendererBackend+' · '+(automatic?'Auto · ':'')+preset.label+' · '+preset.vegetationTrees+' árvores / '+preset.vegetationShrubs+' arbustos detalhados · '+(preset.shadows?'sombras':'sem sombras')+' · '+(preset.waterReflections?'reflexos de água':'água leve')+' · '+(preset.fxaa?'suavização':'pós-processamento reduzido');
}
function setQualityMode(mode:QualityMode,persist=true){qualityMode=mode;if(persist){try{localStorage.setItem(qualityKey,mode)}catch{}}qualitySelect.value=mode;if(mode==='auto'){adaptationWarmup=12000;lowSamples=0;highSamples=0;applyQuality(currentQuality,true)}else applyQuality(mode)}
qualitySelect.addEventListener('change',()=>setQualityMode(qualitySelect.value as QualityMode));
let adaptationClock=0,adaptationWarmup=12000,lowSamples=0,highSamples=0;
 scene.onBeforeRenderObservable.add(()=>{if(qualityMode!=='auto')return;const dt=engine.getDeltaTime();if(adaptationWarmup>0){adaptationWarmup=Math.max(0,adaptationWarmup-dt);return}adaptationClock+=dt;if(adaptationClock<2500)return;adaptationClock=0;const fps=engine.getFps();if(fps<27){lowSamples++;highSamples=0}else if(fps>51){highSamples++;lowSamples=0}else{lowSamples=0;highSamples=0}if(lowSamples>=4){applyQuality(stepQuality(currentQuality,-1,qualityLimits.minimum,adaptiveMaximum),true);lowSamples=0}else if(highSamples>=8){applyQuality(stepQuality(currentQuality,1,qualityLimits.minimum,adaptiveMaximum),true);highSamples=0}});
setQualityMode(qualityMode,false);
const blockers:{x:number;z:number;r:number}[]=[],breezePlants:TransformNode[]=[];
const broadleafTreeSlots:TransformNode[]=[],restingaThicketSlots:TransformNode[]=[];
const treeTrunkTemplates=new Map<'restinga'|'forest'|'araucaria',Mesh>();
function treeTrunk(parent:TransformNode,kind:'restinga'|'forest'|'araucaria',height:number){let template=treeTrunkTemplates.get(kind);if(!template){template=MeshBuilder.CreateCylinder('Shared shaped tree trunk · '+kind,{height,diameterTop:.22,diameterBottom:.7,tessellation:8},scene);template.position.set(0,height/2,0);template.material=M.bark;template.parent=parent;treeTrunkTemplates.set(kind,template);return template}const instance=template.createInstance('Instanced shaped tree trunk · '+kind);instance.position.set(0,height/2,0);instance.parent=parent;return instance}
function tree(x:number,z:number,scale:number,kind:'restinga'|'forest'|'araucaria'='forest'){const root=new TransformNode('Native coastal tree',scene);root.position.set(x,coastalElevation(x,z),z);root.scaling.setAll(scale);const h=kind==='araucaria'?12:kind==='forest'?8.5:5;const trunk=treeTrunk(root,kind,h);if(kind==='araucaria'){for(let k=0;k<5;k++)sphere('Layered araucaria canopy',new Vector3(0,h*.48+k*1.45,0),new Vector3((5-k*.4)*1.5,1.7,5-k*.4),k%2?M.leaf:M.forest,root,7)}else for(let k=0;k<(kind==='forest'?8:5);k++){const a=k*2.4,r=kind==='forest'?4:2.4;sphere('Faceted native foliage',new Vector3(Math.cos(a)*r*.45,h*.7+(k%3)*.7,Math.sin(a)*r*.45),new Vector3(r*(k%2?.9:1.12),2.5,r),k%4===0?M.leaf2:k%3===0?M.forest:M.leaf,root,8)}if(kind==='restinga')for(let j=0;j<4;j++){const blade=cyl('Beach grass blade',new Vector3((j-1.5)*.25,.5,0),1,.02,.05,j%2?M.leaf2:M.leaf,root,5);blade.rotation.z=(j-1.5)*.15}else{shadows.addShadowCaster(trunk);blockers.push({x,z,r:kind==='forest'?1.2*scale:.7*scale})}return root}
function shrub(x:number,z:number,s:number){const root=new TransformNode('Restinga thicket',scene);root.position.set(x,coastalElevation(x,z),z);root.scaling.setAll(s);for(let i=0;i<7;i++){const a=i*2.399,r=.36+(i%3)*.07,leaf=sphere('Long coastal restinga leaves',new Vector3(Math.cos(a)*r,.42+(i%4)*.15,Math.sin(a)*r),new Vector3(.95,.48,.43),i%3?M.leaf2:M.leaf,root,8);leaf.rotation.y=a;leaf.rotation.z=Math.sin(a)*.16}for(let i=0;i<3;i++){const stem=cyl('Restinga branch beneath leaves',new Vector3((i-1)*.14,.27,0),.55,.025,.07,M.bark,root,5);stem.rotation.z=(i-1)*.22}breezePlants.push(root);return root}
for(let i=0;i<83;i++){const x=-76+(i*47)%130,z=25+(i*29)%96;if(x>48||(x>-28&&x<18&&z<59))continue;const kind=i%13===0?'araucaria':'forest',root=tree(x,z,.78+(i%5)*.1,kind);if(kind==='forest')broadleafTreeSlots.push(root)}
for(let i=0;i<46;i++){const x=-70+(i*31)%127,z=91+(i*13)%34;if(x>55)continue;const kind=i%10===0?'araucaria':'forest',root=tree(x,z,.8+(i%4)*.13,kind);if(kind==='forest')broadleafTreeSlots.push(root)}
for(let i=0;i<44;i++){const x=-57+(i*37)%116,z=-120+(i*19)%48;if(x>48||(x>0&&x<48&&z>-105))continue;restingaThicketSlots.push(shrub(x,z,.72+(i%5)*.1))}
for(let i=0;i<35;i++){const x=-57+(i*43)%110,z=-28+(i*17)%58;if(x>47||(Math.abs(x)<13&&Math.abs(z)<12))continue;restingaThicketSlots.push(shrub(x,z,.74+(i%4)*.12))}
const vegetationReplacements=new Map<TransformNode,{procedural:AbstractMesh[];instances:InstancedMesh[]}>();
let glbTreeTemplates:Mesh[]|null=null,glbShrubTemplates:Mesh[]|null=null;
const sortScenicSlots=(slots:TransformNode[])=>slots.map(root=>({root,d:Vector3.DistanceSquared(root.position,new Vector3(43,0,7))})).sort((a,b)=>a.d-b.d).map(item=>item.root);
function useVegetationAsset(root:TransformNode,templates:Mesh[],label:string,enabled:boolean){let replacement=vegetationReplacements.get(root);if(!replacement){if(!enabled)return;const procedural=root.getChildMeshes().slice();const instances=templates.map((template,part)=>{const instance=template.createInstance(`${label} · parte ${part+1}`);instance.parent=root;instance.position.copyFrom(template.position);instance.rotation.copyFrom(template.rotation);if(template.rotationQuaternion)instance.rotationQuaternion=template.rotationQuaternion.clone();instance.scaling.copyFrom(template.scaling);instance.isPickable=false;instance.setEnabled(false);return instance});replacement={procedural,instances};vegetationReplacements.set(root,replacement)}for(const mesh of replacement.procedural)mesh.setEnabled(!enabled);for(const instance of replacement.instances)instance.setEnabled(enabled)}
function applyVegetationAssets(level:QualityLevel){if(!glbTreeTemplates||!glbShrubTemplates)return;const preset=graphicsPresets[level],selectedTrees=new Set(sortScenicSlots(broadleafTreeSlots).slice(0,preset.vegetationTrees)),selectedShrubs=new Set(sortScenicSlots(restingaThicketSlots).slice(0,preset.vegetationShrubs));for(const root of broadleafTreeSlots)useVegetationAsset(root,glbTreeTemplates,'Árvore costeira ilustrativa GLB',selectedTrees.has(root));for(const root of restingaThicketSlots)useVegetationAsset(root,glbShrubTemplates,'Arbusto costeiro ilustrativo GLB',selectedShrubs.has(root))}
applyVegetationQuality=applyVegetationAssets;
async function upgradeVegetationToGlb(){
 try{
  await import('@babylonjs/loaders/glTF/2.0/glTFLoader.js');
  await import('@babylonjs/loaders/glTF/2.0/Extensions/KHR_texture_transform.js');
  const [treeImport,bushImport]=await Promise.all([
   SceneLoader.ImportMeshAsync(null,assetUrl('assets/models/nature/polyhaven/'),'island-tree-optimized.glb',scene),
   SceneLoader.ImportMeshAsync(null,assetUrl('assets/models/nature/polyhaven/'),'wild-rooibos-optimized.glb',scene),
  ]);
  const sources=(meshes:AbstractMesh[])=>meshes.filter((mesh):mesh is Mesh=>mesh instanceof Mesh&&mesh.getTotalVertices()>0);
  const treeSources=sources(treeImport.meshes),bushSources=sources(bushImport.meshes);if(!treeSources.length||!bushSources.length)throw new Error('Os modelos de vegetação não contêm malhas renderizáveis.');
  for(const template of [...treeSources,...bushSources]){template.isVisible=false;template.isPickable=false}
  glbTreeTemplates=treeSources;glbShrubTemplates=bushSources;applyVegetationAssets(currentQuality);
 }catch(error){console.warn('Modelos GLB de vegetação indisponíveis; a cena mantém a vegetação procedural.',error)}
}
void upgradeVegetationToGlb();
for(let i=0;i<26;i++){const x=56+(i%5)*2,z=-112+Math.floor(i/5)*24,r=sphere('Layered sea-worn granite',new Vector3(x,coastalElevation(x,z)+.52+(i%3)*.2,z),new Vector3(2.7+(i%3)*.4,1.2+(i%3)*.35,2+(i%4)*.3),i%4?M.rock:M.stone,undefined,6);r.rotation.set(i*.12,i*.51,i*.19)}
// Afloramento costeiro compacto e inconfundível: habitat de observação do Tropidurus.
const rockyShoreSlots:{mesh:Mesh|InstancedMesh;rotation:Vector3}[]=[];for(let i=0;i<9;i++){const a=i*2.4,x=62+Math.cos(a)*(2.3+(i%3)*.65),z=20+Math.sin(a)*(2+(i%2)*.8),rock=sphere('Imbituba rocky shore outcrop',new Vector3(x,coastalElevation(x,z)+.58+(i%3)*.13,z),new Vector3(2.6+(i%3)*.5,1.25+(i%2)*.3,2+(i%4)*.3),i%3?M.rock:M.stone,undefined,7);rock.rotation.set(.1*i,.7*i,.12*i);if(rock instanceof Mesh||rock instanceof InstancedMesh)rockyShoreSlots.push({mesh:rock,rotation:rock.rotation.clone()})}
async function upgradeRockyShoreToGlb(){
 try{
  await import('@babylonjs/loaders/glTF/2.0/glTFLoader.js');
  const imported=await SceneLoader.ImportMeshAsync(null,assetUrl('assets/models/nature/polyhaven/'),'rock_07_optimized.glb',scene);
  const source=imported.meshes.find(mesh=>mesh instanceof Mesh&&mesh.getTotalVertices()>0);
  if(!source||!(source instanceof Mesh)){console.warn('O modelo GLB de rocha não contém uma malha renderizável; mantendo as rochas procedurais.');return}
  const bounds=source.getBoundingInfo().boundingBox.extendSize.scale(2);if(bounds.x<=0||bounds.y<=0||bounds.z<=0)return;
  source.isVisible=false;source.isPickable=false;source.position.set(0,-1000,0);
  for(const [i,slot] of rockyShoreSlots.entries()){
   slot.mesh.setEnabled(false);
   const rock=source.createInstance(`Afloramento GLB · Tropidurus imbituba ${i+1}`);rock.position.copyFrom(slot.mesh.position);rock.rotation.copyFrom(slot.rotation);
   const target=slot.mesh.scaling;rock.scaling.set(target.x/bounds.x,target.y/bounds.y,target.z/bounds.z);rock.isPickable=false;
  }
 }catch(error){console.warn('Falha ao carregar a rocha GLB; preservadas as formas procedurais.',error)}
}
void upgradeRockyShoreToGlb();
async function loadCoastalCliffLandmark(){
 try{
  await import('@babylonjs/loaders/glTF/2.0/glTFLoader.js');
  await import('@babylonjs/loaders/glTF/2.0/Extensions/KHR_texture_transform.js');
  const result=await SceneLoader.ImportMeshAsync(null,assetUrl('assets/models/nature/polyhaven/coastal-cliff-01/'),'coastal-cliff-01.glb',scene);
  const cliff=result.meshes.find(mesh=>mesh instanceof Mesh&&mesh.getTotalVertices()>0);
  if(!(cliff instanceof Mesh)){console.warn('O modelo do costão não contém uma malha renderizável.');return}
  const importedMaterial=cliff.material as PBRMaterialType|null;
  if(importedMaterial&&'albedoTexture' in importedMaterial){const litMaterial=new StandardMaterial('Coastal cliff PBR fallback',scene);litMaterial.diffuseTexture=importedMaterial.albedoTexture||rockTex;litMaterial.bumpTexture=importedMaterial.bumpTexture||rockTex;litMaterial.bumpTexture.level=.24;litMaterial.diffuseColor=importedMaterial.albedoTexture?importedMaterial.albedoColor.clone():new Color3(.62,.6,.51);litMaterial.emissiveColor=new Color3(.16,.14,.11);litMaterial.specularColor=new Color3(.18,.19,.17);litMaterial.specularPower=24;litMaterial.disableLighting=true;litMaterial.backFaceCulling=false;cliff.material=litMaterial}
  cliff.name='CC0 photogrammetric coastal cliff landmark';cliff.rotation.y=-Math.PI/2;cliff.scaling.setAll(.42);cliff.isPickable=false;cliff.checkCollisions=false;cliff.setAbsolutePosition(new Vector3(75,coastalElevation(75,12)+.28,12));
 }catch(error){console.warn('Modelo de costão indisponível; os afloramentos procedurais continuam ativos.',error)}
}
// O GLB fotogramétrico tem uma silhueta escura e recortada no fallback WebGL 2;
// permanece no acervo, mas não é carregado até a correção do material.
function butia(x:number,z:number,s:number){const root=new TransformNode('Butia-da-praia palm',scene);root.position.set(x,coastalElevation(x,z),z);root.scaling.setAll(s);cyl('Ringed butia trunk',new Vector3(0,2.8,0),5.6,.42,.7,M.bark,root,10);for(let i=0;i<8;i++){const a=i*Math.PI/4,end=new Vector3(Math.cos(a)*2.8,5.4,Math.sin(a)*2.8);const branch=MeshBuilder.CreateCylinder('Long arching frond',{height:3.1,diameterTop:.02,diameterBottom:.12,tessellation:5},scene);branch.position.copyFrom(new Vector3(0,5.65,0).add(end).scale(.5));branch.rotation.x=Math.PI/2-Math.atan2(end.y-5.65,Math.hypot(end.x,end.z));branch.rotation.z=Math.atan2(end.z,end.x);branch.material=i%3?M.leaf:M.leaf2;branch.parent=root;for(let j=1;j<6;j++){const t=j/7,p=Vector3.Lerp(new Vector3(0,5.6,0),end,t),l=box('Fine feathered butia leaflet',p.add(new Vector3(Math.cos(a+1)*.32,0,Math.sin(a+1)*.32)),new Vector3(.67,.035,.13),j%2?M.leaf:M.leaf2,root);l.rotation.y=a}}for(let i=0;i<7;i++){const a=i*2.399;sphere('Golden butia fruit',new Vector3(Math.cos(a)*.34,1.2,Math.sin(a)*.34),new Vector3(.23,.27,.23),M.fruit,root,7)}shadows.addShadowCaster(root.getChildMeshes()[0]);blockers.push({x,z,r:.8*s});return root}
butia(34,-36,1.28);butia(44,-42,.88);butia(22,39,.82);butia(-48,37,.75);
for(let i=0;i<36;i++){const x=15+(i*17)%44,z=-118+(i*11)%40;tree(x,z,.7+(i%4)*.12,'restinga')}
function sculptedDune(i:number){const width=15+(i%3)*3,depth=10+(i%4)*2,x=18+(i*13)%39,z=-117+Math.floor(i/3)*10,mesh=MeshBuilder.CreateGround('Sculpted coastal dune with wind ripples',{width,height:depth,subdivisions:24,updatable:true},scene),positions=mesh.getVerticesData(VertexBuffer.PositionKind),indices=mesh.getIndices();if(!positions||!indices)return mesh;for(let k=0;k<positions.length;k+=3){const vx=positions[k],vz=positions[k+2],nx=vx/(width*.5),nz=vz/(depth*.5),edge=Math.max(0,1-nx*nx)*Math.max(0,1-nz*nz),ridge=Math.exp(-((vx+(i%2?2:-2))**2)/(width*width*.12)),ripple=Math.sin(vz*1.5+i*.8+vx*.32)*.055;positions[k+1]=Math.max(0,edge*(.2+ridge*.55)+ripple*edge)}const normals:number[]=[];VertexData.ComputeNormals(positions,indices,normals);mesh.updateVerticesData(VertexBuffer.PositionKind,positions);mesh.updateVerticesData(VertexBuffer.NormalKind,normals);mesh.position.set(x,coastalElevation(x,z)-.12,z);mesh.material=i%3?M.sand:M.lightSand;mesh.isPickable=false;return mesh}
for(let i=0;i<12;i++)sculptedDune(i);
function house(x:number,z:number,s:number){const root=new TransformNode('Coastal cottage',scene);root.position.set(x,coastalElevation(x,z),z);root.scaling.setAll(s);box('Weathered stone cottage foundation',new Vector3(0,.2,0),new Vector3(7.2,.4,5.2),M.stone,root);box('Whitewashed lime walls',new Vector3(0,1.75,0),new Vector3(7,3.1,5),M.cream,root);const roof=MeshBuilder.CreateCylinder('Terracotta hipped roof',{height:7.8,diameterTop:0,diameterBottom:8,tessellation:4},scene);roof.position.set(0,4,0);roof.rotation.y=Math.PI/4;roof.scaling.y=.58;roof.material=M.roof;roof.parent=root;box('Front roof fascia',new Vector3(0,3.28,2.72),new Vector3(7.2,.2,.18),M.wood,root);box('Wooden front door',new Vector3(0,.98,2.56),new Vector3(.92,1.86,.12),M.bark,root);box('Door lintel',new Vector3(0,1.96,2.63),new Vector3(1.2,.14,.18),M.wood,root);sphere('Worn door handle',new Vector3(.31,.97,2.65),new Vector3(.08,.08,.04),M.gold,root,7);for(const xw of [-2.1,2.1]){box('Blue cottage window',new Vector3(xw,1.85,2.56),new Vector3(1.05,.95,.13),M.water,root);for(const side of [-1,1])box('Painted window shutter',new Vector3(xw+side*.61,1.85,2.56),new Vector3(.17,1.1,.15),M.cloth,root);box('Window crossbar',new Vector3(xw,1.85,2.66),new Vector3(1.05,.08,.05),M.cream,root);box('Window mullion',new Vector3(xw,1.85,2.66),new Vector3(.08,.95,.05),M.cream,root)}box('Cottage porch awning',new Vector3(0,2.22,3.1),new Vector3(3.3,.12,1.3),M.roof,root);for(const side of [-1,1])cyl('Porch timber post',new Vector3(side*1.5,1.16,3.55),2.2,.12,.16,M.wood,root,8);box('Cottage doorstep',new Vector3(0,.16,3.1),new Vector3(2,.26,1),M.wood,root);return root}
house(-28,20,1.1);house(-42,5,.84);house(-30,-15,.9);house(-9,25,.77);house(-9,58,1.25);
const lookout=new TransformNode('Whale watching boardwalk',scene);lookout.position.set(68,coastalElevation(68,42),42);for(let i=0;i<8;i++)box('Deck plank',new Vector3(0,.2,i*.7),new Vector3(7,.3,.64),M.wood,lookout);for(const side of [-1,1])for(let i=0;i<8;i++){box('Railing post',new Vector3(side*3.2,.9,i*.7),new Vector3(.15,1.4,.15),M.wood,lookout);if(i<7)box('Wooden handrail',new Vector3(side*3.2,1.45,i*.7+.35),new Vector3(.16,.14,.72),M.lightSand,lookout)}
const sign=new TransformNode('Interpretive trail sign',scene);sign.position.set(36,coastalElevation(36,12),12);sign.rotation.y=-Math.PI/2;box('Signpost',new Vector3(0,1,0),new Vector3(.2,2,.2),M.bark,sign);box('Signboard',new Vector3(0,2,0),new Vector3(2,.95,.15),M.wood,sign);const signInset=box('Sign inset',new Vector3(0,2,.1),new Vector3(1.7,.7,.04),M.lightSand,sign);
function fieldPanel(imagePath:string,title:string,latin:string,credit:string){
 const texture=new DynamicTexture('Illustrated field-guide panel · '+title,{width:512,height:220},scene,false),context=texture.getContext() as CanvasRenderingContext2D;
 const paint=(image?:HTMLImageElement)=>{context.fillStyle='#e9dfc8';context.fillRect(0,0,512,220);context.fillStyle='#304a3d';context.fillRect(180,0,332,220);if(image){const crop=Math.max(160/image.naturalWidth,220/image.naturalHeight),w=image.naturalWidth*crop,h=image.naturalHeight*crop;context.drawImage(image,(160-w)/2,(220-h)/2,w,h)}else{context.fillStyle='#b8c79a';context.fillRect(0,0,160,220)}context.fillStyle='#e9dfc8';context.font='bold 15px Arial';context.fillText('CADERNO DE CAMPO',198,40);context.font='bold 27px Arial';context.fillText(title,198,88,295);context.font='italic 19px Arial';context.fillText(latin,198,121,295);context.fillStyle='#d5c697';context.font='15px Arial';context.fillText('OBSERVE COM DISTÂNCIA',198,163);context.font='11px Arial';context.fillText(credit,198,197,300);texture.update(false)};
 const image=new Image();image.onload=()=>paint(image);image.onerror=()=>paint();image.src=assetUrl(imagePath);
 const material=mat('Printed field-guide panel · '+title,Color3.White());material.diffuseTexture=texture;material.specularColor=Color3.Black();material.emissiveColor=new Color3(.08,.08,.07);signInset.material=material;
}
fieldPanel('assets/wildlife/butia-catarinensis.webp','Butiá-da-praia','Butia catarinensis','Foto: João Gava Just · CC BY-NC');
function makeIuna(){
 const root=new TransformNode('Iuna · menina exploradora',scene),body=new TransformNode('Iuna upper body and breathing',scene);body.parent=root;
 const rigVisual=new TransformNode('Iuna rigged GLB character',scene);rigVisual.parent=root;rigVisual.setEnabled(false);
 // Silhouette: practical field layers, clear face, tied hair and a small naturalist's kit.
 cap('Teal field jacket',new Vector3(0,1.38,0),1.05,.39,M.cloth,body);box('Jacket front panel',new Vector3(0,1.39,.345),new Vector3(.48,.73,.035),M.cloth,body);
 cyl('Field belt',new Vector3(0,.98,0),.13,.78,.82,M.gold,body,12);box('Left jacket pocket',new Vector3(-.23,1.22,.37),new Vector3(.22,.23,.035),M.leaf,body);box('Right jacket pocket',new Vector3(.23,1.22,.37),new Vector3(.22,.23,.035),M.leaf,body);
 for(let i=0;i<3;i++)sphere('Jacket brass buttons',new Vector3(0,1.57-i*.18,.38),new Vector3(.045,.045,.025),M.gold,body,7);
 const leftLeg=new TransformNode('Iuna left leg gait',scene),rightLeg=new TransformNode('Iuna right leg gait',scene);leftLeg.parent=root;rightLeg.parent=root;leftLeg.position.set(-.21,.94,0);rightLeg.position.set(.21,.94,0);
 for(const [name,leg] of [['Left',leftLeg],['Right',rightLeg]] as const){cap(name+' field trouser leg',new Vector3(0,-.34,0),.76,.17,M.trouser,leg);cap(name+' reinforced walking boot',new Vector3(0,-.75,.08),.38,.17,M.boot,leg);box(name+' boot sole',new Vector3(0,-.91,.12),new Vector3(.31,.07,.4),M.hair,leg)}
 const arms=[new TransformNode('Iuna left arm swing',scene),new TransformNode('Iuna right arm swing',scene)];arms.forEach((arm,i)=>{arm.parent=root;arm.position.set(i===0?-.45:.45,1.72,0);cap(i===0?'Left jacket sleeve':'Right jacket sleeve',new Vector3(0,-.24,0),.62,.17,M.cloth,arm);cap(i===0?'Left hand':'Right hand',new Vector3(0,-.63,.02),.23,.115,M.skin,arm)});
 cyl('Soft neck scarf',new Vector3(0,1.91,.02),.2,.42,.42,M.coral,body,10);const scarfTail=new TransformNode('Scarf tail in coastal breeze',scene);scarfTail.parent=body;scarfTail.position.set(.12,1.87,-.02);const tail=MeshBuilder.CreateCylinder('Flowing scarf tail',{height:.55,diameterTop:.045,diameterBottom:.2,tessellation:7},scene);tail.position.y=-.25;tail.rotation.z=-.28;tail.material=M.coral;tail.parent=scarfTail;
 // Face and hair are built from layered meshes so the character reads clearly at the game camera scale.
 cap('Iuna face',new Vector3(0,2.24,.015),.69,.32,M.skin,body);sphere('Hair cap',new Vector3(0,2.49,-.055),new Vector3(.76,.43,.69),M.hair,body,12);
 for(const x of [-.34,.34]){const braid=new TransformNode(x<0?'Left braided pigtail':'Right braided pigtail',scene);braid.parent=body;braid.position.set(x,2.12,-.13);for(let j=0;j<5;j++)sphere('Braided hair segment',new Vector3(x<0?-.015:.015,-j*.14,0),new Vector3(.19-j*.012,.2,.19-j*.012),M.hair,braid,8);sphere('Coral braid tie',new Vector3(0,-.1,.035),new Vector3(.2,.1,.2),M.coral,braid,7)}
 for(let i=0;i<5;i++){const x=(i-2)*.13;sphere('Soft swept fringe',new Vector3(x,2.43,.27),new Vector3(.17,.19,.15),M.hair,body,8)}
 for(const x of [-.125,.125]){sphere('Expressive eye',new Vector3(x,2.27,.307),new Vector3(.047,.062,.032),M.hair,body,8);sphere('Eye catchlight',new Vector3(x-.012,2.292,.335),new Vector3(.016,.018,.01),M.cream,body,6)}
 sphere('Small nose',new Vector3(0,2.19,.33),new Vector3(.055,.05,.045),M.skin,body,7);sphere('Warm cheek',new Vector3(-.2,2.16,.28),new Vector3(.09,.055,.03),M.coral,body,7);sphere('Warm cheek',new Vector3(.2,2.16,.28),new Vector3(.09,.055,.03),M.coral,body,7);
 const strap=MeshBuilder.CreateTube('Naturalist satchel woven shoulder strap',{path:[new Vector3(-.32,1.78,-.18),new Vector3(-.2,1.48,-.39),new Vector3(-.36,1.03,-.48)],radius:.045,tessellation:6},scene);strap.material=M.gold;strap.parent=body;
 const satchel=sphere('Soft canvas field satchel',new Vector3(-.36,1.08,-.34),new Vector3(.38,.46,.16),M.trouser,body,10);satchel.rotation.z=-.12;box('Satchel back flap',new Vector3(-.36,1.23,-.49),new Vector3(.3,.14,.035),M.gold,body);
 box('Field notebook cover',new Vector3(.16,1.33,.39),new Vector3(.25,.31,.06),M.trouser,body);box('Notebook spine',new Vector3(.04,1.33,.425),new Vector3(.035,.31,.02),M.coral,body);
 const sm=new StandardMaterial('Contact shadow',scene);sm.diffuseColor=new Color3(.08,.12,.1);sm.alpha=.2;sm.disableLighting=true;const shadow=MeshBuilder.CreateDisc('Soft shadow under Iuna',{radius:.8,tessellation:24},scene);shadow.rotation.x=Math.PI/2;shadow.position.y=.015;shadow.material=sm;
 return{root,body,rigVisual,shadow,leftLeg,rightLeg,arms,scarfTail};
}
const hero=makeIuna();hero.root.position.set(43,coastalElevation(43,7),7);camera.target.set(43,hero.root.position.y+1.1,7);
const keys=new Set<string>(),touch=new Set<string>(),touchPointers=new Map<number,Set<string>>();
function setTouchPointer(pointerId:number,inputs:Set<string>){touchPointers.set(pointerId,inputs);touch.clear();for(const held of touchPointers.values())for(const input of held)touch.add(input)}
function releaseTouchPointer(pointerId:number){if(!touchPointers.delete(pointerId))return;touch.clear();for(const held of touchPointers.values())for(const input of held)touch.add(input)}
function clearTouchInputs(){touchPointers.clear();touch.clear()}
type CharacterLook={name:string;skin:string;hair:string;eyes:string;face:string;outfit:string};
const characterKey='iuna-3d-character-v1';
const character:CharacterLook={name:'Jogador',skin:'warm',hair:'chestnut',eyes:'brown',face:'natural',outfit:'restinga'};
try{Object.assign(character,JSON.parse(localStorage.getItem(characterKey)||'{}'))}catch{}
const characterColors={skin:{warm:new Color3(.66,.4,.27),light:new Color3(.83,.59,.4),deep:new Color3(.39,.22,.16),rosy:new Color3(.76,.48,.39)},hair:{chestnut:new Color3(.18,.12,.09),dark:new Color3(.09,.07,.06),black:new Color3(.035,.04,.045),copper:new Color3(.44,.19,.1),sand:new Color3(.57,.39,.2)},eyes:{brown:new Color3(.19,.1,.055),hazel:new Color3(.43,.27,.1),green:new Color3(.12,.32,.2),blue:new Color3(.13,.31,.48)},outfit:{restinga:{jacket:new Color3(.17,.37,.3),trouser:new Color3(.67,.55,.38),accent:new Color3(.79,.59,.28),bag:new Color3(.67,.55,.38)},ocean:{jacket:new Color3(.12,.3,.48),trouser:new Color3(.72,.7,.58),accent:new Color3(.9,.53,.2),bag:new Color3(.15,.25,.33)},sunset:{jacket:new Color3(.62,.26,.19),trouser:new Color3(.38,.32,.28),accent:new Color3(.93,.68,.28),bag:new Color3(.39,.27,.2)},forest:{jacket:new Color3(.28,.39,.2),trouser:new Color3(.43,.35,.25),accent:new Color3(.69,.55,.27),bag:new Color3(.32,.26,.17)}}} as const;
function allowed<T extends Record<string,unknown>>(values:T,key:string,fallback:keyof T):keyof T{return key in values?key as keyof T:fallback}
character.skin=allowed(characterColors.skin,character.skin,'warm');character.hair=allowed(characterColors.hair,character.hair,'chestnut');character.eyes=allowed(characterColors.eyes,character.eyes,'brown');character.outfit=allowed(characterColors.outfit,character.outfit,'restinga');
character.face=character.face==='freckles'?'freckles':'natural';
const nameTexture=new DynamicTexture('Player name label',{width:512,height:128},scene,false);nameTexture.hasAlpha=true;
const nameMaterial=new StandardMaterial('Player name label material',scene);nameMaterial.diffuseTexture=nameTexture;nameMaterial.opacityTexture=nameTexture;nameMaterial.emissiveColor=new Color3(.12,.12,.1);nameMaterial.disableLighting=true;nameMaterial.backFaceCulling=false;
const nameplate=MeshBuilder.CreatePlane('Player name above Iuna',{width:2.35,height:.58},scene);nameplate.parent=hero.root;nameplate.position.set(0,3.55,0);nameplate.billboardMode=Mesh.BILLBOARDMODE_ALL;nameplate.material=nameMaterial;nameplate.isPickable=false;
let riggedIunaSkeleton:Skeleton|null=null;
let riggedIunaSkeletonMesh:AbstractMesh|null=null;
const riggedIunaAnimations=new Map<string,AnimationGroup>();
const riggedIunaTextures=new Map<string,Texture>();
let riggedIunaMaterial:Material|null=null;
let activeRiggedIunaAnimation='';
let activeGesture='';
let riggedGuideSkeleton:Skeleton|null=null;
let riggedGuideSkeletonMesh:AbstractMesh|null=null;
const characterImages=new Map<string,HTMLImageElement>();
let characterTextureRequest=0;
const freckleMaterial=mat('Iuna warm freckles',new Color3(.42,.2,.13));const freckles:AbstractMesh[]=[];for(const side of [-1,1])for(let i=0;i<3;i++)freckles.push(sphere('Face freckle',new Vector3(side*(.14+i*.027),2.16+(i%2)*.035,.321),new Vector3(.024,.021,.012),freckleMaterial,hero.body,6));
function paintPlayerName(){const ctx=nameTexture.getContext() as CanvasRenderingContext2D;ctx.clearRect(0,0,512,128);ctx.fillStyle='#173b3bdc';ctx.strokeStyle='#e8d5a0';ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(18,15,476,96,26);ctx.fill();ctx.stroke();ctx.fillStyle='#fff4dc';ctx.font='bold 43px Nunito, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(character.name||'Jogador',256,64,440);nameTexture.update(false)}
const originalCharacterMaterials=new Map<number,StandardMaterial>(),customMaterials=new Map<string,StandardMaterial>();
function applyCharacterLook(){
 const tones=characterColors.skin as Record<string,Color3>,hairs=characterColors.hair as Record<string,Color3>,eyes=characterColors.eyes as Record<string,Color3>,outfits=characterColors.outfit as Record<string,{jacket:Color3;trouser:Color3;accent:Color3;bag:Color3}>;
 const outfit=outfits[character.outfit]||outfits.restinga;
 if(riggedIunaMaterial)applyRiggedCharacterLook();
 for(const mesh of scene.meshes){if(!mesh.isDescendantOf(hero.root)||!(mesh.material instanceof StandardMaterial))continue;
  let color:Color3|undefined;
  if(/face|hand|nose|cheek/i.test(mesh.name))color=tones[character.skin];
  else if(/expressive eye/i.test(mesh.name))color=eyes[character.eyes];
  else if(/hair|braid segment|fringe/i.test(mesh.name))color=hairs[character.hair];
  else if(/jacket|sleeve/i.test(mesh.name))color=outfit.jacket;
  else if(/trouser|field satchel/i.test(mesh.name))color=outfit.trouser;
  else if(/scarf|braid tie|notebook spine/i.test(mesh.name))color=outfit.accent;
  else if(/shoulder strap|notebook cover|satchel back flap/i.test(mesh.name))color=outfit.bag;
  if(color){const source=originalCharacterMaterials.get(mesh.uniqueId)||mesh.material as StandardMaterial;originalCharacterMaterials.set(mesh.uniqueId,source);const key=`${source.uniqueId}:${color.toHexString()}`;let instance=customMaterials.get(key);if(!instance){instance=source.clone(`Iuna customization ${key}`);instance.diffuseColor=color;customMaterials.set(key,instance)}mesh.material=instance}
 }
 for(const freckle of freckles)freckle.isVisible=character.face==='freckles';
 paintPlayerName();
}
function applyRiggedCharacterLook(){
 if(!riggedIunaMaterial)return;
 const request=++characterTextureRequest,key=`${character.outfit}:${character.skin}:${character.hair}:${character.eyes}`;
 let texture=riggedIunaTextures.get(key);
 if(!texture){
  const imageKey=character.outfit;let image=characterImages.get(imageKey);
  const recolor=(source:HTMLImageElement)=>{
   const canvas=document.createElement('canvas');canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;
   const context=canvas.getContext('2d',{willReadFrequently:true});if(!context)return;
   context.drawImage(source,0,0);const pixels=context.getImageData(0,0,canvas.width,canvas.height),data=pixels.data;
   const skin=characterColors.skin[character.skin as keyof typeof characterColors.skin],hair=characterColors.hair[character.hair as keyof typeof characterColors.hair],eye=characterColors.eyes[character.eyes as keyof typeof characterColors.eyes];
   const skinBase=new Color3(.96,.57,.44),shade=(base:Color3,factor:number)=>[base.r,base.g,base.b].map(v=>Math.round(Math.max(0,Math.min(255,v*factor*255))));
   for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
    const i=(y*canvas.width+x)*4,r=data[i],g=data[i+1],b=data[i+2];if(data[i+3]===0)continue;
    // The atlas keeps hand painted light and shadow; only its warm skin color family changes.
    if(r>185&&g>75&&g<185&&b>48&&b<155&&r-g>48&&g-b>12){const lum=(r*.2126+g*.7152+b*.0722)/(skinBase.r*255*.2126+skinBase.g*255*.7152+skinBase.b*255*.0722);const c=shade(skin,Math.max(.58,Math.min(1.2,lum)));data[i]=c[0];data[i+1]=c[1];data[i+2]=c[2];continue}
    const dark=r<72&&g<55&&b<55;
    // The connected hair island sits around the face in the upper-left UV area.
    // Exclude the central facial features so eyebrows and mouth remain dark.
    const hairIsland=dark&&x<640&&y<330&&(y<175||x<205||x>405||((x<250||x>382)&&y<275));
    if(hairIsland){const lum=Math.max(.58,Math.min(1.25,(r*.2126+g*.7152+b*.0722)/22));const c=shade(hair,lum);data[i]=c[0];data[i+1]=c[1];data[i+2]=c[2];continue}
    // Recolor the small pupil island while preserving its outline and the eye highlight.
    if(dark&&x>=278&&x<=298&&y>=215&&y<=237){const lum=Math.max(.58,Math.min(1.15,(r*.2126+g*.7152+b*.0722)/24));const c=shade(eye,lum);data[i]=c[0];data[i+1]=c[1];data[i+2]=c[2]}
   }
   context.putImageData(pixels,0,0);
   const customized=new DynamicTexture('Iuna look '+key,{width:canvas.width,height:canvas.height},scene,false,Texture.TRILINEAR_SAMPLINGMODE);customized.hasAlpha=true;customized.getContext().drawImage(canvas,0,0);customized.update(false);customized.wrapU=customized.wrapV=Texture.WRAP_ADDRESSMODE;
   riggedIunaTextures.set(key,customized);texture=customized;
   while(riggedIunaTextures.size>8){const first=riggedIunaTextures.entries().next().value as [string,Texture]|undefined;if(!first||first[0]===key)break;first[1].dispose();riggedIunaTextures.delete(first[0])}
   if(request===characterTextureRequest)assignRiggedCharacterTexture(customized);
  };
  if(image?.complete&&image.naturalWidth)recolor(image);else{
   if(!image){image=new Image();characterImages.set(imageKey,image);image.src=assetUrl(`assets/models/characters/kenney-protagonists/iuna-${character.outfit}.png`)}
   image.addEventListener('load',()=>recolor(image!),{once:true});image.addEventListener('error',()=>console.warn('Textura de personagem indisponível; mantendo o visual-base.'),{once:true});
  }
 }else if(request===characterTextureRequest)assignRiggedCharacterTexture(texture);
}
function assignRiggedCharacterTexture(texture:Texture){const material=riggedIunaMaterial as Material&{albedoTexture?:Texture|null;diffuseTexture?:Texture|null};if('albedoTexture'in material)material.albedoTexture=texture;else if('diffuseTexture'in material)material.diffuseTexture=texture}
function makeGesture(name:string,poses:Record<string,Vector3>){
 if(!riggedIunaSkeleton)return;
 const group=new AnimationGroup('Iuna gesture '+name,scene),boneByName=new Map(riggedIunaSkeleton.bones.map(bone=>[bone.name,bone]));
 for(const [boneName,euler] of Object.entries(poses)){const bone=boneByName.get(boneName);if(!bone)continue;const rest=bone.rotationQuaternion.clone(),pose=rest.multiply(Quaternion.FromEulerAngles(euler.x,euler.y,euler.z));const track=new Animation(`${name} ${boneName}`,'rotationQuaternion',30,Animation.ANIMATIONTYPE_QUATERNION,Animation.ANIMATIONLOOPMODE_CYCLE);track.setKeys([{frame:0,value:rest},{frame:14,value:pose},{frame:34,value:pose},{frame:52,value:rest}]);group.addTargetedAnimation(track,bone)}
 if(group.targetedAnimations.length)riggedIunaAnimations.set(name,group);else group.dispose();
}
function playCharacterGesture(name:'observe'|'talk'|'record'){
 if(!riggedIunaAnimations.has(name))return;
 activeGesture=name;
 const current=riggedIunaAnimations.get(activeRiggedIunaAnimation);current?.stop();
 const group=riggedIunaAnimations.get(name)!;group.stop();group.start(false);
 group.onAnimationGroupEndObservable.addOnce(()=>{if(activeGesture===name){activeGesture='';activeRiggedIunaAnimation=''}});
}
function openCharacterEditor(){const el=(id:string)=>document.querySelector<HTMLInputElement|HTMLSelectElement>(id)!;el('#player-name').value=character.name==='Jogador'?'':character.name;el('#skin-tone').value=String(character.skin);el('#hair-color').value=String(character.hair);el('#eye-color').value=String(character.eyes);el('#face-style').value=character.face;el('#outfit-style').value=String(character.outfit);document.querySelector<HTMLElement>('#character-editor')!.hidden=false;keys.clear();clearTouchInputs()}
document.querySelector('#character-button')!.addEventListener('click',openCharacterEditor);
document.querySelector('#character-save')!.addEventListener('click',()=>{const value=(id:string)=>document.querySelector<HTMLInputElement|HTMLSelectElement>(id)!.value;character.name=value('#player-name').trim().replace(/[<>]/g,'').slice(0,18)||'Jogador';character.skin=allowed(characterColors.skin,value('#skin-tone'),'warm');character.hair=allowed(characterColors.hair,value('#hair-color'),'chestnut');character.eyes=allowed(characterColors.eyes,value('#eye-color'),'brown');character.face=value('#face-style')==='freckles'?'freckles':'natural';character.outfit=allowed(characterColors.outfit,value('#outfit-style'),'restinga');applyCharacterLook();try{localStorage.setItem(characterKey,JSON.stringify(character))}catch{}document.querySelector<HTMLElement>('#character-editor')!.hidden=true;say('Personagem atualizado: '+character.name)});
applyCharacterLook();
async function loadRiggedIuna(){
 try{
  await import('@babylonjs/loaders/glTF/2.0/glTFLoader.js');
  const folder=assetUrl('assets/models/characters/kenney-protagonists/');
  const model=await SceneLoader.ImportMeshAsync(null,folder,'character-feminine.glb',scene);
  const roots=model.meshes.filter(mesh=>!mesh.parent||!model.meshes.includes(mesh.parent as AbstractMesh));
  for(const root of roots)root.parent=hero.rigVisual;
  // This pack faces +Z. The gameplay camera is behind the character at azimuth PI,
  // so the GLB must face +Z to keep the face visible in the initial third-person view.
  hero.rigVisual.scaling.setAll(1.12);
  hero.rigVisual.rotation.y=Math.PI;
  for(const mesh of model.meshes){
   if(mesh.getTotalVertices()===0||!mesh.material)continue;
   const cloned=mesh.material.clone('Iuna customizable material');if(cloned)mesh.material=cloned;
   const material=mesh.material as Material&{albedoTexture?:Texture|null;albedoColor?:Color3;diffuseTexture?:Texture|null;diffuseColor?:Color3;roughness?:number;metallic?:number};
   riggedIunaMaterial=mesh.material;
   if('albedoTexture'in material){if(material.albedoColor)material.albedoColor=Color3.White();if('roughness'in material)material.roughness=.82;if('metallic'in material)material.metallic=0}
   else if('diffuseTexture'in material){if(material.diffuseColor)material.diffuseColor=Color3.White()}
  }
  riggedIunaSkeleton=model.skeletons[0]||null;
  riggedIunaSkeletonMesh=model.meshes.find(mesh=>mesh.skeleton===riggedIunaSkeleton)||null;
  if(riggedIunaSkeleton){
   for(const clip of ['idle','walk','run','jump']){
    const imported=await SceneLoader.ImportMeshAsync(null,folder,clip+'.glb',scene),source=imported.animationGroups.find(group=>!group.name.toLowerCase().includes('targeting'));
    if(source){const group=new AnimationGroup('Iuna '+clip,scene),boneByName=new Map(riggedIunaSkeleton.bones.map(bone=>[bone.name,bone]));for(const targeted of source.targetedAnimations){const targetName=(targeted.target as {name?:string}).name,target=targetName?boneByName.get(targetName):undefined;if(target)group.addTargetedAnimation(targeted.animation.clone(true),target)}if(group.targetedAnimations.length)riggedIunaAnimations.set(clip,group);else group.dispose()}
    for(const group of imported.animationGroups)group.dispose();for(const mesh of imported.meshes)mesh.dispose(false,false);for(const skeleton of imported.skeletons)skeleton.dispose();
   }
   makeGesture('observe',{Head:new Vector3(.12,0,0),RightArm:new Vector3(-.8,0,-.24),RightForeArm:new Vector3(-.62,0,0),LeftArm:new Vector3(-.5,0,.18),LeftForeArm:new Vector3(-.42,0,0)});
   makeGesture('talk',{Head:new Vector3(-.08,.08,0),RightArm:new Vector3(-.18,0,-.58),RightForeArm:new Vector3(-.22,0,0)});
   makeGesture('record',{Head:new Vector3(.1,0,0),RightArm:new Vector3(-.42,0,-.32),RightForeArm:new Vector3(-.34,0,0),LeftArm:new Vector3(-.22,0,.22)});
  }
  hero.body.setEnabled(false);hero.leftLeg.setEnabled(false);hero.rightLeg.setEnabled(false);for(const arm of hero.arms)arm.setEnabled(false);hero.rigVisual.setEnabled(true);
  applyCharacterLook();
  activeRiggedIunaAnimation='';
  console.info('Iuna GLB CC0 carregada com '+riggedIunaAnimations.size+' animações esqueléticas.');
 }catch(error){console.warn('Modelo rigado de Iuna indisponível; mantendo o modelo de contingência.',error)}
}
void loadRiggedIuna();
function makeGuide(){const root=new TransformNode('Marina · guide ambiental',scene);root.position.set(39,0,9);cap('Guide linen overshirt',new Vector3(0,1.28,0),1.12,.38,M.gold,root);box('Guide shirt collar',new Vector3(0,1.82,.2),new Vector3(.48,.18,.14),M.cream,root);for(let i=0;i<3;i++)sphere('Guide shirt buttons',new Vector3(0,1.47-i*.17,.355),new Vector3(.035,.035,.025),M.roof,root,6);box('Guide field notebook',new Vector3(.32,1.2,.32),new Vector3(.36,.48,.09),M.cream,root);for(const x of [-.2,.2]){cap('Guide trail trousers',new Vector3(x,.43,0),.76,.15,M.trouser,root);cap('Guide walking boot',new Vector3(x,.09,.06),.32,.15,M.boot,root)}for(const x of [-.48,.48]){cap('Guide rolled sleeve',new Vector3(x,1.42,0),.65,.16,M.gold,root);cap('Guide hand',new Vector3(x,1.08,.025),.2,.1,M.skin,root)}sphere('Guide face',new Vector3(0,2.2,.015),new Vector3(.62,.7,.6),M.skin,root,12);sphere('Guide swept silver hair',new Vector3(0,2.49,-.04),new Vector3(.72,.32,.66),M.cream,root,10);sphere('Guide low bun',new Vector3(0,2.28,-.34),new Vector3(.3,.34,.28),M.cream,root,8);for(const x of [-.12,.12])sphere('Guide attentive eyes',new Vector3(x,2.23,.3),new Vector3(.045,.055,.03),M.hair,root,7);sphere('Guide cheek',new Vector3(-.2,2.12,.27),new Vector3(.075,.05,.025),M.coral,root,6);sphere('Guide cheek',new Vector3(.2,2.12,.27),new Vector3(.075,.05,.025),M.coral,root,6);sphere('Woven sun hat brim',new Vector3(0,2.58,0),new Vector3(1.02,.16,.93),M.lightSand,root,12);cyl('Woven sun hat crown',new Vector3(0,2.7,-.025),.32,.52,.58,M.trouser,root,10);for(let i=0;i<3;i++)cyl('Hat woven band',new Vector3(0,2.56+i*.055,0),.025,.92-i*.025,.92-i*.025,i===1?M.coral:M.gold,root,12);return root}
const guide=makeGuide();guide.position.y=coastalElevation(guide.position.x,guide.position.z);
const guideRigVisual=new TransformNode('Marina rigged GLB character',scene);guideRigVisual.parent=guide;guideRigVisual.scaling.setAll(1.12);guideRigVisual.rotation.y=Math.PI;guideRigVisual.setEnabled(false);
async function loadRiggedGuide(){
 try{
  await import('@babylonjs/loaders/glTF/2.0/glTFLoader.js');
  const folder=assetUrl('assets/models/characters/kenney-protagonists/'),model=await SceneLoader.ImportMeshAsync(null,folder,'character-feminine.glb',scene);
  const roots=model.meshes.filter(mesh=>!mesh.parent||!model.meshes.includes(mesh.parent as AbstractMesh));for(const root of roots)root.parent=guideRigVisual;
  const texture=new Texture(folder+'iuna-forest.png',scene,false,false,Texture.TRILINEAR_SAMPLINGMODE);
  for(const mesh of model.meshes){if(mesh.getTotalVertices()===0||!mesh.material)continue;const cloned=mesh.material.clone('Marina independent material');if(cloned)mesh.material=cloned;const material=mesh.material as Material&{albedoTexture?:Texture|null;albedoColor?:Color3;roughness?:number;metallic?:number};if('albedoTexture'in material){material.albedoTexture=texture;if(material.albedoColor)material.albedoColor=Color3.White();if('roughness'in material)material.roughness=.84;if('metallic'in material)material.metallic=0}}
  const skeleton=model.skeletons[0];riggedGuideSkeleton=skeleton||null;riggedGuideSkeletonMesh=model.meshes.find(mesh=>mesh.skeleton===skeleton)||null;const imported=await SceneLoader.ImportMeshAsync(null,folder,'idle.glb',scene),source=imported.animationGroups.find(group=>!group.name.toLowerCase().includes('targeting'));
  if(skeleton&&source){const idle=new AnimationGroup('Marina idle',scene),byName=new Map(skeleton.bones.map(bone=>[bone.name,bone]));for(const targeted of source.targetedAnimations){const name=(targeted.target as {name?:string}).name,target=name?byName.get(name):undefined;if(target)idle.addTargetedAnimation(targeted.animation.clone(true),target)}if(idle.targetedAnimations.length)idle.start(true);else idle.dispose()}
  for(const group of imported.animationGroups)group.dispose();for(const mesh of imported.meshes)mesh.dispose(false,false);for(const clipSkeleton of imported.skeletons)clipSkeleton.dispose();
  for(const mesh of guide.getChildMeshes())if(!mesh.isDescendantOf(guideRigVisual))mesh.setEnabled(false);guideRigVisual.setEnabled(true);console.info('Marina GLB CC0 carregada com animação idle.');
 }catch(error){console.warn('Modelo rigado da guia indisponível; mantendo o modelo de contingência.',error)}
}
void loadRiggedGuide();
function aimBoneAt(bone:Bone,node:AbstractMesh,localDirection:Vector3){
 const currentDirection=bone.getDirection(Vector3.Up(),node).normalize(),targetDirection=Vector3.TransformNormal(localDirection,node.getWorldMatrix()).normalize();
 const dot=Scalar.Clamp(Vector3.Dot(currentDirection,targetDirection),-1,1);if(dot>.9998||dot<-.9998)return;
 const axis=Vector3.Cross(currentDirection,targetDirection),delta=new Quaternion(axis.x,axis.y,axis.z,1+dot).normalize();
 bone.setRotationQuaternion(delta.multiply(bone.getRotationQuaternion(Space.WORLD,node)),Space.WORLD,node);
}
function settleArms(skeleton:Skeleton|null,node:AbstractMesh|null,phase:number,moving:boolean){
 if(!skeleton||!node||!node.isEnabled())return;
 const bones=new Map(skeleton.bones.map(bone=>[bone.name,bone]));
 for(const side of [-1,1]){
  const suffix=side<0?'Left':'Right',clavicle=bones.get(suffix+'Shoulder'),shoulder=bones.get(suffix+'Arm'),forearm=bones.get(suffix+'ForeArm');
  if(!shoulder||!forearm)continue;
  const swing=moving?Math.sin(phase+(side<0?0:Math.PI))*.24:Math.sin(phase*.28+(side<0?0:Math.PI))*.018;
  if(clavicle)aimBoneAt(clavicle,node,new Vector3(side*.42+swing*.45,-.9,.08));
  aimBoneAt(shoulder,node,new Vector3(side*.13+swing,-1,.07));
  aimBoneAt(forearm,node,new Vector3(-side*.035+swing*.38,-1,.16));
 }
}
function creature(kind:'tuco'|'lizard',p:Vector3){const root=new TransformNode(kind==='tuco'?'Tuco-tuco das dunas':'Tropidurus imbituba · rocky shore illustration',scene);root.position.copyFrom(p);if(kind==='tuco'){const fur=mat('Tuco-tuco sandy coat',new Color3(.46,.31,.22)),muzzle=mat('Tuco-tuco pale muzzle',new Color3(.68,.5,.35));sphere('Tuco-tuco rounded body',new Vector3(0,.58,0),new Vector3(1.7,.95,1.2),fur,root,12);sphere('Tuco-tuco compact head',new Vector3(.55,.83,.04),new Vector3(.8,.72,.75),fur,root,12);sphere('Tuco-tuco muzzle',new Vector3(.91,.68,.04),new Vector3(.42,.32,.45),muzzle,root,9);for(const side of [-1,1]){sphere('Small rounded tuco-tuco ear',new Vector3(.4,1.18,side*.29),new Vector3(.22,.25,.18),fur,root,7);sphere('Tuco-tuco dark eye',new Vector3(.88,.96,side*.28),new Vector3(.075,.09,.06),M.hair,root,7);for(let w=0;w<2;w++){const whisker=MeshBuilder.CreateTube('Fine tuco-tuco whisker',{path:[new Vector3(1.08,.68,side*.2),new Vector3(1.36,.7+w*.06,side*(.42+w*.08))],radius:.012,tessellation:4},scene);whisker.material=M.cream;whisker.parent=root}}for(let i=0;i<4;i++){const leg=cap('Short burrowing foot',new Vector3((i%2)*.9-.45,.25,i<2?-.42:.42),.34,.095,fur,root);leg.rotation.z=(i%2?1:-1)*.28;sphere('Broad digging claw',new Vector3((i%2)*.9-.45,.16,i<2?-.51:.51),new Vector3(.2,.11,.12),muzzle,root,6)}sphere('Tuco-tuco soft back highlight',new Vector3(-.18,.94,-.02),new Vector3(.88,.2,.94),muzzle,root,9)}else{const scale=mat('Rock-dappled olive lizard scales',new Color3(.42,.48,.35)),belly=mat('Warm pale lizard underside',new Color3(.68,.64,.51)),darkScale=mat('Lizard mottled saddle patches',new Color3(.3,.35,.29));sphere('Tropidurus broad flattened torso',new Vector3(0,.24,0),new Vector3(1.5,.4,.72),scale,root,14);sphere('Tropidurus pale belly',new Vector3(.05,.1,0),new Vector3(1.12,.18,.58),belly,root,12);sphere('Tropidurus triangular head',new Vector3(.68,.34,0),new Vector3(.66,.42,.55),scale,root,12);sphere('Tropidurus blunt snout',new Vector3(1,.25,0),new Vector3(.36,.22,.39),belly,root,9);for(let i=0;i<5;i++){const patch=sphere('Natural mottled dorsal marking',new Vector3(.25-i*.23,.44,(i%2?1:-1)*.18),new Vector3(.25,.08,.17),darkScale,root,7);patch.rotation.y=i*.35}for(const side of [-1,1]){sphere('Lizard eye ridge',new Vector3(.86,.51,side*.19),new Vector3(.18,.12,.12),darkScale,root,7);sphere('Lizard dark alert eye',new Vector3(.93,.49,side*.245),new Vector3(.075,.075,.05),M.hair,root,7);sphere('Lizard eye glint',new Vector3(.95,.51,side*.278),new Vector3(.02,.02,.015),M.cream,root,6)}for(const [x,side] of [[-.43,-1],[-.43,1],[.43,-1],[.43,1]]){const limb=cap('Splayed rock-gripping lizard limb',new Vector3(x,.16,side*.35),.48,.075,scale,root);limb.rotation.z=x<0?-.7:.7;limb.rotation.x=side*.65;const footX=x+(x<0?-.14:.16);sphere('Lizard palm on rock',new Vector3(footX,.07,side*.55),new Vector3(.2,.08,.16),scale,root,7);for(let toe=0;toe<3;toe++){const toeMesh=MeshBuilder.CreateCylinder('Fine lizard toes', {height:.25,diameterTop:.025,diameterBottom:.06,tessellation:5},scene);toeMesh.position.set(footX+(toe-1)*.08,.06,side*(.61+Math.abs(toe-1)*.04));toeMesh.rotation.x=Math.PI/2;toeMesh.rotation.z=(toe-1)*.24;toeMesh.material=scale;toeMesh.parent=root}}
 for(let i=0;i<4;i++){const segment=cap('Tapered lizard tail segment',new Vector3(-.82-i*.24,.22,0),.55,.16-i*.028,i%2?scale:darkScale,root);segment.rotation.z=Math.PI/2}for(let i=0;i<7;i++)sphere('Small keeled back scale',new Vector3(.38-i*.16,.47,0),new Vector3(.11,.065,.12),darkScale,root,6)}return root}
const tucoBurrow=sphere('Tuco-tuco burrow mouth',entries[5].position.add(new Vector3(0,.05,1.5)),new Vector3(1.7,.12,1.15),M.bark,undefined,10);if(tucoBurrow.material)tucoBurrow.material.alpha=.8;const tuco=creature('tuco',entries[5].position.add(new Vector3(0,-.2,1.5)));tuco.scaling.setAll(.58);const lizard=creature('lizard',entries[4].position.add(new Vector3(0,.72,0)));lizard.scaling.setAll(.75);lizard.rotation.y=-.5;
const whaleRoot=new TransformNode('Southern right whale · observation simulation',scene);whaleRoot.position.set(114,.5,44);const whaleMat=mat('Whale slate blue',new Color3(.19,.3,.34)),whaleBelly=mat('Whale sunlit underside',new Color3(.48,.53,.49)),whaleCallosity=mat('Natural pale callosity accents',new Color3(.78,.72,.58));sphere('Whale broad tapered body',new Vector3(0,0,0),new Vector3(9,2.5,3),whaleMat,whaleRoot,20);sphere('Whale softly lit underside',new Vector3(-.25,-.55,0),new Vector3(7.4,1.35,2.56),whaleBelly,whaleRoot,16);sphere('Whale arched calloused head',new Vector3(-3,.1,0),new Vector3(3.4,2.25,3.1),whaleMat,whaleRoot,16);for(let i=0;i<8;i++){const side=i%2?1:-1;sphere('Raised baleen whale callosity',new Vector3(-4.05+(i>>1)*.38,.99+(i%3)*.08,side*(.65+(i%3)*.22)),new Vector3(.28,.16,.22),whaleCallosity,whaleRoot,7)}for(const side of [-1,1]){const fin=sphere('Long southern right whale pectoral fin',new Vector3(-.45,-.58,side*2.35),new Vector3(2.35,.34,.72),whaleMat,whaleRoot,12);fin.rotation.y=side*.22;fin.rotation.x=side*.13}const whaleTail=new TransformNode('Whale tail stock and flukes',scene);whaleTail.parent=whaleRoot;whaleTail.position.set(4.2,.1,0);const fluke=sphere('Broad notched whale flukes',new Vector3(.65,.02,0),new Vector3(1.65,.26,4.3),whaleMat,whaleTail,12);fluke.rotation.x=.08;sphere('Whale blowhole',new Vector3(-2.65,1.25,0),new Vector3(.36,.12,.28),M.hair,whaleRoot,8);
const mist=sphere('Whale breath',new Vector3(-2,2,0),new Vector3(.4,1.6,.5),M.foam,whaleRoot,8);
const markers=entries.map(e=>{const n=new TransformNode('Field observation · '+e.id,scene);n.position.copyFrom(e.position);if(e.kind==='lookout'){cyl('Brass binoculars',new Vector3(0,1.8,0),.35,.7,.7,M.gold,n,8)}else if(e.kind==='flora'){for(let i=0;i<3;i++){const flower=sphere('Wild dune flowers',new Vector3((i-1)*.35,.5,.2),new Vector3(.17,.17,.17),M.fruit,n,6)}}return n});
const mapCanvas=document.querySelector<HTMLCanvasElement>('#map-canvas')!;
const mapCtx=mapCanvas.getContext('2d')!;
const minimap=document.querySelector<HTMLElement>('#minimap')!;
const mapToggle=document.querySelector<HTMLButtonElement>('#map-toggle')!;
const mapLegend=document.querySelector<HTMLElement>('#map-legend')!;
const zoneLegend=document.querySelector<HTMLElement>('#zone-legend')!;
const mapViews=document.querySelector<HTMLElement>('#map-views')!;
const mapSource=document.querySelector<HTMLElement>('#map-source')!;
const mapFootnote=document.querySelector<HTMLElement>('#map-footnote')!;
const mapHeadingTitle=document.querySelector<HTMLElement>('#map-heading-title')!;
const mapButtons=Array.from(document.querySelectorAll<HTMLButtonElement>('[data-map-view]'));
type ZoneFeature={properties:{zone:string};geometry:{type:string;coordinates:any}};
type ZoneMap={features:ZoneFeature[];source?:string;retrieved?:string};
let zoneMap:ZoneMap|null=null,mapView:'scene'|'apa'='scene';
const zoneColors:Record<string,string>={'Zona de conservação':'#73956f','Zona de manejo de recursos pesqueiros':'#62aeb6','Zona de produção rural':'#c0ad75','Zona de uso divergente':'#bd967c','Zona de uso moderado':'#9eb487','Zona de uso múltiplo':'#d9bd80','Zona de uso restrito':'#8fa7a0','Zona populacional':'#bd9073','Zona urbanizada':'#a87865'};
const MAP={minX:-92,maxX:225,minZ:-130,maxZ:125};
const mapScale=mapCanvas.width/220;
function mapPoint(x:number,z:number){return{x:(x-MAP.minX)/(MAP.maxX-MAP.minX)*mapCanvas.width,y:(MAP.maxZ-z)/(MAP.maxZ-MAP.minZ)*mapCanvas.height}}
function mapLine(points:Vector3[],color:string,width:number){mapCtx.beginPath();points.forEach((p,i)=>{const q=mapPoint(p.x,p.z);i?mapCtx.lineTo(q.x,q.y):mapCtx.moveTo(q.x,q.y)});mapCtx.strokeStyle=color;mapCtx.lineWidth=width*mapScale;mapCtx.lineCap='round';mapCtx.lineJoin='round';mapCtx.stroke()}
function drawMap(){const w=mapCanvas.width,h=mapCanvas.height,p=mapPoint,expanded=minimap.classList.contains('expanded'),u=mapScale;
 mapCtx.clearRect(0,0,w,h);const land=mapCtx.createLinearGradient(0,0,0,h);land.addColorStop(0,'#7f936e');land.addColorStop(.56,'#9a9a70');land.addColorStop(1,'#c8b27f');mapCtx.fillStyle=land;mapCtx.fillRect(0,0,w,h);
 const forestTop=p(-90,125).y,forestBottom=p(-90,54).y;mapCtx.fillStyle='#4e7057';mapCtx.fillRect(0,forestTop,w,forestBottom-forestTop);
 // Curvas topográficas estilizadas para dar leitura de relevo sem sugerir cartografia oficial.
 mapCtx.save();mapCtx.strokeStyle='#c5d0a21f';mapCtx.lineWidth=1.15*u;for(let i=0;i<6;i++){mapCtx.beginPath();const y=forestTop+(i+1)*(forestBottom-forestTop)/7;mapCtx.moveTo(-10*u,y);mapCtx.bezierCurveTo(w*.2,y-22*u,w*.34,y+17*u,w*.52,y-8*u);mapCtx.bezierCurveTo(w*.72,y-32*u,w*.84,y+16*u,w+10*u,y-12*u);mapCtx.stroke()}mapCtx.restore();
 const duneTop=p(0,-61).y;mapCtx.fillStyle='#d6c18f';mapCtx.fillRect(0,duneTop,w,h-duneTop);mapCtx.save();mapCtx.strokeStyle='#f3e2b65a';mapCtx.lineWidth=1.15*u;for(let i=0;i<8;i++){const y=duneTop+18*u+i*22*u;mapCtx.beginPath();mapCtx.moveTo(0,y);mapCtx.bezierCurveTo(w*.25,y-10*u,w*.37,y+12*u,w*.62,y-5*u);mapCtx.bezierCurveTo(w*.8,y-17*u,w*.91,y+9*u,w,y-4*u);mapCtx.stroke()}mapCtx.restore();
 const shoreLeft=p(51,0).x,shoreRight=p(75,0).x,shore=mapCtx.createLinearGradient(shoreLeft,0,shoreRight,0);shore.addColorStop(0,'#bda778');shore.addColorStop(.55,'#e4d0a1');shore.addColorStop(1,'#b9aa7d');mapCtx.fillStyle=shore;mapCtx.fillRect(shoreLeft,0,shoreRight-shoreLeft,h);
 const seaX=p(75,0).x,sea=mapCtx.createLinearGradient(seaX,0,w,0);sea.addColorStop(0,'#55aaa5');sea.addColorStop(.22,'#398b96');sea.addColorStop(1,'#286b7e');mapCtx.fillStyle=sea;mapCtx.fillRect(seaX,0,w-seaX,h);mapCtx.strokeStyle='#d7e6d083';mapCtx.lineWidth=2*u;mapCtx.beginPath();mapCtx.moveTo(seaX,0);mapCtx.bezierCurveTo(seaX-8*u,h*.28,seaX+5*u,h*.61,seaX-2*u,h);mapCtx.stroke();
 // Costão representado como referência visual do cenário 3D.
 mapCtx.fillStyle='#646b60';const rockA=p(55,0),rockB=p(71,0);mapCtx.fillRect(rockA.x,rockA.y-24*u,rockB.x-rockA.x,47*u);
 const trail=[new Vector3(-20,0,-2),new Vector3(1,0,2),new Vector3(22,0,8),new Vector3(46,0,14),new Vector3(58,0,31),new Vector3(50,0,49),new Vector3(28,0,70)],duneTrail=[new Vector3(-2,0,-4),new Vector3(10,0,-27),new Vector3(27,0,-46),new Vector3(42,0,-70),new Vector3(33,0,-91)];mapLine(trail,'#42584b',5.2);mapLine(trail,'#ead8ae',2.8);mapLine(duneTrail,'#796c50',4.2);mapLine(duneTrail,'#f3e4c1',2.1);
 const label=(text:string,x:number,y:number,color:string)=>{mapCtx.font=`900 ${Math.round((expanded?9:7)*u)}px Nunito, sans-serif`;mapCtx.textAlign='left';mapCtx.textBaseline='middle';mapCtx.lineJoin='round';mapCtx.lineWidth=2.7*u;mapCtx.strokeStyle='#193b39d9';mapCtx.strokeText(text,x,y);mapCtx.fillStyle=color;mapCtx.fillText(text,x,y)};
 label(expanded?'PARQUE ESTADUAL DA SERRA DO TABULEIRO':'SERRA DO TABULEIRO',8*u,forestTop+12*u,'#fff3d4');label('APA DA BALEIA FRANCA',p(17,-17).x,p(17,-17).y,'#f7efdc');label('DUNAS · SETOR SUL',6*u,h-12*u,'#394b3d');label('OCEANO',w-62*u,14*u,'#f5f5e4');label('COSTÃO',Math.max(3*u,shoreLeft-2*u),p(0,37).y,'#f5efdf');
 for(const e of entries){if(e.id==='beach')continue;const q=p(e.position.x,e.position.z),found=saved.discovered.includes(e.id),goal=currentMission()===e.id;mapCtx.beginPath();mapCtx.arc(q.x,q.y,(goal?4.1:3.1)*u,0,Math.PI*2);mapCtx.fillStyle=goal?'#d7784e':found?'#bdd47f':e.id==='guide'?'#e0a953':e.kind==='lookout'?'#fbf0cf':'#9eb476';mapCtx.fill();mapCtx.strokeStyle='#203a34';mapCtx.lineWidth=1.15*u;mapCtx.stroke();if(expanded){const text=e.id==='guide'?'Guia':e.id==='whale'?'Mirante':e.id==='lizard'?'Tropidurus':e.id==='tuco'?'Tuco-tuco':'Butiá';mapCtx.font=`bold ${7*u}px Nunito,sans-serif`;mapCtx.textAlign='left';mapCtx.lineJoin='round';mapCtx.lineWidth=2*u;mapCtx.strokeStyle='#eee3c7';mapCtx.strokeText(text,q.x+5*u,q.y-5*u);mapCtx.fillStyle='#263d35';mapCtx.fillText(text,q.x+5*u,q.y-5*u)}}
 // Baleia em sua coordenada real no mar, separada do ponto de observação.
 const whale=p(whaleRoot.position.x,whaleRoot.position.z);mapCtx.beginPath();mapCtx.ellipse(whale.x,whale.y,4.8*u,2.5*u,0,0,Math.PI*2);mapCtx.fillStyle='#f5eee0';mapCtx.fill();mapCtx.strokeStyle='#286b75';mapCtx.lineWidth=u;mapCtx.stroke();
 // Janela aproximada de visão da câmera.
 const target=mapPoint(camera.target.x,camera.target.z),vw=camera.radius*1.22/(MAP.maxX-MAP.minX)*w,vh=camera.radius*.88/(MAP.maxZ-MAP.minZ)*h;mapCtx.strokeStyle='#fff4ccdd';mapCtx.lineWidth=1.2*u;mapCtx.setLineDash([3*u,2*u]);mapCtx.strokeRect(target.x-vw/2,target.y-vh/2,vw,vh);mapCtx.setLineDash([]);
 const heroPos=mapPoint(hero.root.position.x,hero.root.position.z),angle=hero.root.rotation.y;mapCtx.save();mapCtx.translate(heroPos.x,heroPos.y);mapCtx.rotate(Math.atan2(Math.sin(angle),-Math.cos(angle)));mapCtx.beginPath();mapCtx.moveTo(0,-5*u);mapCtx.lineTo(3.8*u,4*u);mapCtx.lineTo(-3.8*u,4*u);mapCtx.closePath();mapCtx.fillStyle='#fff09b';mapCtx.fill();mapCtx.strokeStyle='#243c34';mapCtx.lineWidth=1.2*u;mapCtx.stroke();mapCtx.restore();
}
function coordList(coordinates:any,out:number[][]=[]):number[][]{if(typeof coordinates?.[0]==='number')out.push(coordinates as number[]);else if(Array.isArray(coordinates))for(const item of coordinates)coordList(item,out);return out}
function drawRegionalMap(){if(!zoneMap)return;const w=mapCanvas.width,h=mapCanvas.height,features=zoneMap.features;let minLon=Infinity,maxLon=-Infinity,minLat=Infinity,maxLat=-Infinity;for(const f of features)for(const [lon,lat] of coordList(f.geometry.coordinates)){minLon=Math.min(minLon,lon);maxLon=Math.max(maxLon,lon);minLat=Math.min(minLat,lat);maxLat=Math.max(maxLat,lat)}if(!Number.isFinite(minLon))return;const meanLat=(minLat+maxLat)/2,cos=Math.cos(meanLat*Math.PI/180),minX=(minLon-.04)*cos,maxX=(maxLon+.04)*cos,minY=minLat-.09,maxY=maxLat+.2,pad=11*mapScale,s=Math.min((w-2*pad)/(maxX-minX),(h-2*pad)/(maxY-minY)),ox=(w-(maxX-minX)*s)/2,oy=(h-(maxY-minY)*s)/2;
 const project=(lon:number,lat:number)=>({x:ox+(lon*cos-minX)*s,y:h-(oy+(lat-minY)*s)});mapCtx.clearRect(0,0,w,h);const ocean=mapCtx.createLinearGradient(0,0,w,h);ocean.addColorStop(0,'#74aeb0');ocean.addColorStop(1,'#367e91');mapCtx.fillStyle=ocean;mapCtx.fillRect(0,0,w,h);
 for(const f of features){const polygons=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const rings of polygons){mapCtx.beginPath();for(const ring of rings){ring.forEach((pair:number[],i:number)=>{const q=project(pair[0],pair[1]);i?mapCtx.lineTo(q.x,q.y):mapCtx.moveTo(q.x,q.y)});mapCtx.closePath()}mapCtx.fillStyle=zoneColors[f.properties.zone]||'#b4b28b';mapCtx.fill('evenodd');mapCtx.strokeStyle='#fff7e4dd';mapCtx.lineWidth=.58*mapScale;mapCtx.stroke()}}
 const drawPlace=(lon:number,lat:number,label:string,color:string,dx:number,dy:number)=>{const q=project(lon,lat),tx=q.x+dx*mapScale,ty=q.y+dy*mapScale;mapCtx.beginPath();mapCtx.moveTo(q.x,q.y);mapCtx.lineTo(tx,ty);mapCtx.strokeStyle='#173a38';mapCtx.lineWidth=1.1*mapScale;mapCtx.stroke();mapCtx.beginPath();mapCtx.arc(q.x,q.y,4*mapScale,0,Math.PI*2);mapCtx.fillStyle=color;mapCtx.fill();mapCtx.strokeStyle='#173a38';mapCtx.lineWidth=1.2*mapScale;mapCtx.stroke();mapCtx.font=`800 ${7.4*mapScale}px Nunito,sans-serif`;mapCtx.textAlign='left';mapCtx.textBaseline='middle';mapCtx.lineJoin='round';mapCtx.lineWidth=2.4*mapScale;mapCtx.strokeStyle='#f4eddc';mapCtx.strokeText(label,tx+4*mapScale,ty);mapCtx.fillStyle='#193a39';mapCtx.fillText(label,tx+4*mapScale,ty)};
 drawPlace(-48.67,-28.24,'Imbituba · referência regional','#fff1a2',5,-6);drawPlace(-48.8,-27.68,'Parque Estadual da Serra do Tabuleiro · ao norte','#efaa79',5,8);
 mapCtx.save();mapCtx.fillStyle='#173b3bea';mapCtx.strokeStyle='#e7d4a7';mapCtx.lineWidth=1*mapScale;mapCtx.beginPath();mapCtx.roundRect(9*mapScale,9*mapScale,Math.min(w*.43,272*mapScale),36*mapScale,5*mapScale);mapCtx.fill();mapCtx.stroke();mapCtx.font=`900 ${9*mapScale}px Nunito,sans-serif`;mapCtx.fillStyle='#fff2d3';mapCtx.textAlign='left';mapCtx.textBaseline='middle';mapCtx.fillText('APA DA BALEIA FRANCA',18*mapScale,20*mapScale);mapCtx.font=`600 ${6.3*mapScale}px Nunito,sans-serif`;mapCtx.fillStyle='#d7dfc8';mapCtx.fillText('ZONEAMENTO ICMBio · 2020 · NORTE ↑',18*mapScale,33*mapScale);mapCtx.restore();
 mapCtx.font=`900 ${10*mapScale}px Nunito,sans-serif`;mapCtx.textAlign='right';mapCtx.textBaseline='top';mapCtx.lineWidth=2*mapScale;mapCtx.lineJoin='round';mapCtx.strokeStyle='#1b4140';mapCtx.strokeText('N ↑',w-9*mapScale,9*mapScale);mapCtx.fillStyle='#fff4d8';mapCtx.fillText('N ↑',w-9*mapScale,9*mapScale);
}
function updateZoneLegend(){const zones=[...new Set((zoneMap?.features||[]).map(f=>f.properties.zone))].sort((a,b)=>a.localeCompare(b,'pt-BR'));zoneLegend.innerHTML=zones.map(z=>'<span><i style="background:'+ (zoneColors[z]||'#b4b28b')+'"></i>'+z+'</span>').join('')}
async function setMapView(view:'scene'|'apa'){mapView=view;mapHeadingTitle.textContent=view==='apa'?'APA DA BALEIA FRANCA · REGIÃO':'MAPA DE ÁREAS NATURAIS';mapButtons.forEach(b=>b.classList.toggle('active',b.dataset.mapView===view));mapLegend.hidden=view!=='scene'||!minimap.classList.contains('expanded');zoneLegend.hidden=view!=='apa'||!minimap.classList.contains('expanded');mapSource.hidden=view!=='apa';mapFootnote.classList.toggle('apa-view',view==='apa');mapFootnote.textContent=view==='apa'?'Zoneamento ICMBio · 2020 · Serra do Tabuleiro ao norte':'Cena esquemática · sem coordenadas de campo';if(view==='scene'){drawMap();return}if(!zoneMap){try{const response=await fetch(mapCanvas.dataset.apaMap||'');if(!response.ok)throw new Error('Mapa oficial indisponível');zoneMap=await response.json() as ZoneMap;updateZoneLegend()}catch{say('Não foi possível carregar o mapa oficial agora.');return}}drawRegionalMap()}
function setMapExpanded(expanded:boolean){minimap.classList.toggle('expanded',expanded);mapViews.hidden=!expanded;mapLegend.hidden=!expanded||mapView!=='scene';zoneLegend.hidden=!expanded||mapView!=='apa';mapSource.hidden=!expanded||mapView!=='apa';mapToggle.setAttribute('aria-expanded',String(expanded));mapToggle.setAttribute('aria-label',expanded?'Minimizar mapa':'Expandir mapa');mapToggle.firstChild!.textContent=expanded?'MINIMIZAR ':'EXPANDIR ';if(expanded)void setMapView(mapView);else{mapHeadingTitle.textContent='MAPA DE ÁREAS NATURAIS';mapFootnote.textContent='Cena esquemática · sem coordenadas de campo';mapFootnote.classList.remove('apa-view');drawMap()}}
mapToggle.addEventListener('click',()=>setMapExpanded(!minimap.classList.contains('expanded')));mapButtons.forEach(b=>b.addEventListener('click',()=>void setMapView(b.dataset.mapView as 'scene'|'apa')));
let jumpRequested=false;window.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','m','M'].includes(e.key))e.preventDefault();if(e.code==='Space'&&!e.repeat)jumpRequested=true;keys.add(e.key.toLowerCase())});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
window.addEventListener('blur',()=>{keys.clear();clearTouchInputs()});document.addEventListener('visibilitychange',()=>{if(document.hidden){keys.clear();clearTouchInputs()}});
const touchStick=document.querySelector<HTMLElement>('#touch-stick')!,touchStickKnob=document.querySelector<HTMLElement>('#touch-stick-knob')!;
function updateTouchStick(e:PointerEvent){const rect=touchStick.getBoundingClientRect(),radius=Math.max(1,(Math.min(rect.width,rect.height)-touchStickKnob.offsetWidth)*.5),cx=rect.left+rect.width*.5,cy=rect.top+rect.height*.5,dx=e.clientX-cx,dy=e.clientY-cy,length=Math.hypot(dx,dy),scale=length>radius?radius/length:1,x=dx*scale,y=dy*scale,deadZone=radius*.2,inputs=new Set<string>();if(y< -deadZone)inputs.add('forward');if(y>deadZone)inputs.add('back');if(x< -deadZone)inputs.add('left');if(x>deadZone)inputs.add('right');setTouchPointer(e.pointerId,inputs);touchStickKnob.style.transform=`translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`}
touchStick.addEventListener('pointerdown',e=>{e.preventDefault();touchStick.setPointerCapture(e.pointerId);updateTouchStick(e)});touchStick.addEventListener('pointermove',e=>{if(touchStick.hasPointerCapture(e.pointerId))updateTouchStick(e)});
function releaseStick(e:PointerEvent){releaseTouchPointer(e.pointerId);touchStickKnob.style.transform='translate(-50%,-50%)'}
touchStick.addEventListener('pointerup',releaseStick);touchStick.addEventListener('pointercancel',releaseStick);touchStick.addEventListener('lostpointercapture',releaseStick);
document.querySelectorAll<HTMLButtonElement>('[data-touch-action]').forEach(button=>{const action=button.dataset.touchAction!;button.addEventListener('pointerdown',e=>{e.preventDefault();button.setPointerCapture(e.pointerId);if(action==='jump')jumpRequested=true;else setTouchPointer(e.pointerId,new Set([action]))});const release=(e:PointerEvent)=>releaseTouchPointer(e.pointerId);button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release)});
let near:Entry|null=null,active:Entry|null=null,toastTimer=0;
const hint=document.querySelector<HTMLElement>('#interaction-hint')!,hintText=hint.querySelector('span')!,toast=document.querySelector<HTMLElement>('#toast')!;
const missionTitle=document.querySelector<HTMLElement>('#mission-title')!,missionText=document.querySelector<HTMLElement>('#mission-text')!,region=document.querySelector<HTMLElement>('#region-label')!;
function currentMission(){return missionOrder.find(x=>!saved.completed.includes(x))||''}
function save(){localStorage.setItem(storageKey,JSON.stringify(saved));hud()}
function hud(){const id=currentMission();missionTitle.textContent=id?missionNames[id]:'Trilha livre para explorar';missionText.textContent=id==='guide'?'Converse com a guia ambiental':id==='butia'?'Encontre e observe o butiá-da-praia':id==='beach'?'Visite a praia e conheça a restinga':id==='whale'?'Vá ao mirante e observe o mar':id==='tuco'?'Encontre o tuco-tuco nas dunas':'Missões principais concluídas';document.querySelector('#discoveries')!.textContent=String(saved.discovered.length);document.querySelector('#missions')!.textContent=String(saved.completed.length)}
function say(s:string){toast.textContent=s;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=window.setTimeout(()=>toast.classList.remove('show'),2400)}
function photoMarkup(e:Entry){if(!e.image)return'';return'<figure class="field-photo"><img src="'+assetUrl(e.image)+'" alt="Foto de referência: '+e.name+'" loading="lazy"><figcaption>Foto de referência · '+(e.photoCredit||'crédito na fonte')+(e.photoUrl?' · <a href="'+e.photoUrl+'" target="_blank" rel="noopener">origem e licença</a>':'')+'</figcaption></figure>'}
function sourceMarkup(e:Entry){if(!e.sources?.length)return'';return'<section class="entry-sources"><h2>Fontes consultadas</h2><ul>'+e.sources.map(s=>'<li><a href="'+s.url+'" target="_blank" rel="noopener">'+s.label+'</a></li>').join('')+'</ul></section>'}
function openEntry(e:Entry){active=e;playCharacterGesture(e.kind==='guide'?'talk':'observe');document.querySelector('#dialog-title')!.textContent=e.name;const latin=e.latin?'<p class="scientific-name"><i>'+e.latin+'</i></p>':'';document.querySelector('#dialog-content')!.innerHTML=photoMarkup(e)+latin+'<p><b>Habitat de referência:</b> '+e.habitat+'</p><p><b>Para observar:</b> '+e.about+'</p>'+(e.editorialNote?'<p class="editorial-note">'+e.editorialNote+'</p>':'')+sourceMarkup(e)+'<p class="note">Registro de aprendizagem. Esta interação não cria nem valida um registro de campo.</p>';const action=document.querySelector<HTMLButtonElement>('#dialog-action')!;action.textContent=saved.discovered.includes(e.id)?'Já está no diário':'Registrar descoberta';document.querySelector<HTMLElement>('#dialog')!.hidden=false;keys.clear();clearTouchInputs()}
function record(){document.querySelector<HTMLElement>('#dialog')!.hidden=true;if(active){playCharacterGesture('record');if(!saved.discovered.includes(active.id))saved.discovered.push(active.id);if(!saved.completed.includes(active.id))saved.completed.push(active.id);const n=active.name;saved.completed=saved.completed.filter(x=>missionOrder.includes(x));save();say(n+' registrado no diário de campo')}active=null}
document.querySelector('#dialog-action')!.addEventListener('click',record);document.querySelectorAll('.close-dialog').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll<HTMLElement>('.dialog').forEach(d=>d.hidden=true);active=null}));
function journal(){const cards=entries.filter(e=>e.kind==='flora'||e.kind==='fauna'||e.kind==='lookout');document.querySelector('#album-content')!.innerHTML='<div class="album-grid">'+cards.map(e=>{const found=saved.discovered.includes(e.id);return'<article class="album-card '+(found?'':'locked')+'">'+(found?photoMarkup(e):'')+'<b>'+(found?e.name:'Descoberta ainda não registrada')+'</b><small>'+(found&&e.latin?'<i>'+e.latin+'</i>':found?'Ecossistema':'Explore para revelar a ficha')+'</small><small>'+(found?e.habitat:'Fauna e flora costeira')+'</small>'+(found&&e.editorialNote?'<small class="editorial-note">'+e.editorialNote+'</small>':'')+'</article>'}).join('')+'</div><p><b>Missões:</b> '+saved.completed.length+' de '+missionOrder.length+' registradas</p><section class="sources-panel"><h2>Fontes para estudo</h2><ul><li><a href="'+icmbioUrl+'" target="_blank" rel="noopener">ICMBio — APA da Baleia Franca, objetivos, documentos e limites</a></li><li><a href="'+planUrl+'" target="_blank" rel="noopener">Plano de Manejo — capítulos de flora, cetáceos, aves, fauna terrestre e conservação</a></li><li><a href="https://www.gov.br/icmbio/pt-br/assuntos/biodiversidade/unidade-de-conservacao/unidades-de-biomas/marinho/lista-de-ucs/apa-da-baleia-franca/arquivos/shapes__zoneamento__apa_baleia_franca.zip" target="_blank" rel="noopener">Dados oficiais do zoneamento (ICMBio, 2020)</a></li><li><a href="https://floradobrasil.jbrj.gov.br/" target="_blank" rel="noopener">Flora e Funga do Brasil — Jardim Botânico do Rio de Janeiro</a></li><li><a href="https://www.gbif.org/occurrence/6510768807" target="_blank" rel="noopener">GBIF — registro regional de Ctenomys minutus em Jaguaruna</a></li></ul><p>As fichas separam referência taxonômica, informação regional e posição ilustrativa. Consulte a referência e a observação editorial de cada espécie; a localização dentro da APA requer confirmação em inventários e fontes especializadas.</p></section>';document.querySelector<HTMLElement>('#album')!.hidden=false}
document.querySelector('#journal-button')!.addEventListener('click',journal);document.querySelector('#album-close')!.addEventListener('click',()=>document.querySelector<HTMLElement>('#album')!.hidden=true);document.querySelector('#touch-action')!.addEventListener('click',()=>near&&openEntry(near));
window.addEventListener('keydown',e=>{if(e.repeat)return;if(e.key.toLowerCase()==='m'){setMapExpanded(!minimap.classList.contains('expanded'));return}if(e.key.toLowerCase()==='e'&&near&&document.querySelector<HTMLElement>('#dialog')!.hidden)openEntry(near);if(e.key.toLowerCase()==='j'){const a=document.querySelector<HTMLElement>('#album')!;if(a.hidden)journal();else a.hidden=true}if(e.key==='Escape'){document.querySelectorAll<HTMLElement>('.dialog').forEach(d=>d.hidden=true);active=null;setMapExpanded(false)}});
const birds:AbstractMesh[]=[];const birdMat=mat('Distant bird silhouettes',new Color3(.2,.3,.26));for(let i=0;i<4;i++){const b=sphere('Coastal bird gliding',new Vector3(-35+i*13,14,42+i*8),new Vector3(.4,.15,1.5),birdMat,undefined,6);birds.push(b)}
const ripples:Mesh[]=[];for(let i=0;i<16;i++){const r=MeshBuilder.CreateGround('Tidal shimmer',{width:1.3+(i%4)*.55,height:.07},scene);r.position.set(82,-.02,-110+i*14);r.material=M.foam;r.visibility=.2;ripples.push(r)}
const animatedRoots=[hero.root,hero.shadow,whaleRoot,whaleTail,lizard,mist,...breezePlants,...birds,...ripples];
for(const mesh of scene.meshes){if(!(mesh instanceof InstancedMesh)&&!animatedRoots.some(root=>mesh===root||mesh.isDescendantOf(root)))mesh.freezeWorldMatrix()}
let clock=0,lastHint='',mapTick=0,jumpHeight=0,jumpVelocity=0;const walk=new Vector3(),velocity=new Vector3();
scene.onBeforeRenderObservable.add(()=>{const dt=Math.min(engine.getDeltaTime()/1000,.05),t=performance.now()*.001;clock+=dt;mapTick+=dt;mist.scaling.y=.7+Math.max(0,Math.sin(t*.8))*.7;mist.visibility=.2+Math.max(0,Math.sin(t*.8))*.6;whaleRoot.position.y=.45+Math.sin(t*.55)*.24;whaleRoot.rotation.z=Math.sin(t*.22)*.012;whaleTail.rotation.z=Math.sin(t*.7)*.045;lizard.rotation.y=-.5+Math.sin(t*.6)*.025;
const fwd= camera.target.subtract(camera.position);fwd.y=0;fwd.normalize();const right=new Vector3(fwd.z,0,-fwd.x);walk.set(0,0,0);if(keys.has('w')||keys.has('arrowup')||touch.has('forward'))walk.addInPlace(fwd);if(keys.has('s')||keys.has('arrowdown')||touch.has('back'))walk.subtractInPlace(fwd);if(keys.has('d')||keys.has('arrowright')||touch.has('right'))walk.addInPlace(right);if(keys.has('a')||keys.has('arrowleft')||touch.has('left'))walk.subtractInPlace(right);
const paused=!document.querySelector<HTMLElement>('#dialog')!.hidden||!document.querySelector<HTMLElement>('#album')!.hidden||minimap.classList.contains('expanded');
if(paused)walk.set(0,0,0);const sprinting=(keys.has('control')||touch.has('sprint'))&&walk.lengthSquared()>.001;const speed=walk.lengthSquared()>.001?(sprinting?8.0:5.2):0;if(speed)walk.normalize();const response=1-Math.exp(-dt*(speed?7:9));velocity.x=Scalar.Lerp(velocity.x,walk.x*speed,response);velocity.z=Scalar.Lerp(velocity.z,walk.z*speed,response);
const tryX=Scalar.Clamp(hero.root.position.x+velocity.x*dt,-84,78),tryZ=Scalar.Clamp(hero.root.position.z+velocity.z*dt,-124,112);const blocked=(x:number,z:number)=>blockers.some(b=>Math.hypot(x-b.x,z-b.z)<b.r+.58);
let nextX=hero.root.position.x,nextZ=hero.root.position.z;if(!blocked(tryX,tryZ)){nextX=tryX;nextZ=tryZ}else{if(!blocked(tryX,nextZ))nextX=tryX;if(!blocked(nextX,tryZ))nextZ=tryZ;velocity.scaleInPlace(.55)}if(jumpRequested&&!paused&&jumpHeight<=0.001)jumpVelocity=7.2;jumpRequested=false;if(jumpHeight>0||jumpVelocity>0){jumpVelocity-=19*dt;jumpHeight+=jumpVelocity*dt;if(jumpHeight<=0){jumpHeight=0;jumpVelocity=0}}hero.root.position.x=nextX;hero.root.position.y=coastalElevation(nextX,nextZ)+jumpHeight;hero.root.position.z=nextZ;
const moving=velocity.lengthSquared()>.12,airborne=jumpHeight>.08;if(moving){const targetYaw=Math.atan2(velocity.x,velocity.z),diff=Math.atan2(Math.sin(targetYaw-hero.root.rotation.y),Math.cos(targetYaw-hero.root.rotation.y));hero.root.rotation.y+=diff*(1-Math.exp(-dt*10))}const gait=Math.min(1,Math.sqrt(velocity.lengthSquared())/4.8),step=t*(sprinting?13.2:10);hero.body.position.y=.018+Math.sin(t*(moving?10:1.8))*(moving?.026:.012);hero.body.rotation.z=Scalar.Lerp(hero.body.rotation.z,moving?Math.sin(step)*.025:0,1-Math.exp(-dt*(moving?8:5)));hero.leftLeg.rotation.x=airborne ? .34 : Math.sin(step)*.48*gait;hero.rightLeg.rotation.x=airborne ? -.34 : -Math.sin(step)*.48*gait;hero.arms[0].rotation.x=airborne ? -.62 : -Math.sin(step)*.34*gait;hero.arms[1].rotation.x=airborne ? -.62 : Math.sin(step)*.34*gait;if(activeGesture&&moving){riggedIunaAnimations.get(activeGesture)?.stop();activeGesture=''}const riggedClip=airborne?'jump':moving?(sprinting?'run':'walk'):'idle';if(!activeGesture&&riggedClip!==activeRiggedIunaAnimation){riggedIunaAnimations.get(activeRiggedIunaAnimation)?.stop();const next=riggedIunaAnimations.get(riggedClip);if(next){next.start(riggedClip!=='jump');activeRiggedIunaAnimation=riggedClip}}hero.scarfTail.rotation.z=-.28+Math.sin(t*3.2)*.045+Math.sin(step+.8)*.07*gait;for(let i=0;i<breezePlants.length;i++)breezePlants[i].rotation.z=Math.sin(t*.8+i*.73)*.025;hero.shadow.position.x=hero.root.position.x;hero.shadow.position.y=coastalElevation(hero.root.position.x,hero.root.position.z)+.01;hero.shadow.position.z=hero.root.position.z;camera.target=Vector3.Lerp(camera.target,new Vector3(hero.root.position.x,hero.root.position.y+1,hero.root.position.z),1-Math.exp(-dt*6));
for(let i=0;i<ripples.length;i++){ripples[i].position.x=82+Math.sin(t*.6+i)*1.2;ripples[i].visibility=.12+Math.max(0,Math.sin(t*.9+i*.8))*.22}
for(let i=0;i<birds.length;i++){birds[i].position.x=-35+i*13+Math.sin(t*.16+i)*4;birds[i].position.y=14+Math.sin(t*.8+i)*.4}
near=null;let best=5;for(const e of entries){const d=Math.hypot(hero.root.position.x-e.position.x,hero.root.position.z-e.position.z);if(d<best){best=d;near=e}}hint.hidden=!near;if(near){hintText.textContent=near.kind==='guide'?'Conversar':near.kind==='lookout'?'Observar o mar':near.kind==='beach'?'Explorar a praia':'Observar '+near.name;if(lastHint!==near.id){lastHint=near.id;say(near.name)}}else lastHint='';
const m=currentMission();region.textContent=hero.root.position.z>48?'SERRA DO TABULEIRO · TRECHO EDUCATIVO':hero.root.position.z< -58?'DUNAS DO SETOR SUL · APA':'ENSEADA DO VENTO · APA DA BALEIA FRANCA';if(m==='tuco')region.textContent='DUNAS DO SETOR SUL · APA';if(mapTick>.05){if(mapView==='scene'||!minimap.classList.contains('expanded'))drawMap();mapTick=0}});
scene.onBeforeRenderObservable.add(()=>{
 const moving=velocity.lengthSquared()>.12,sprinting=keys.has('control')||touch.has('sprint'),phase=clock*(sprinting?10:7);
 if(!activeGesture)settleArms(riggedIunaSkeleton,riggedIunaSkeletonMesh,phase,moving);
 settleArms(riggedGuideSkeleton,riggedGuideSkeletonMesh,clock*.65,false);
});
let loadingFinished=false;const finishLoading=()=>{if(loadingFinished)return;loadingFinished=true;const l=document.querySelector<HTMLElement>('#loading');if(l){l.style.opacity='0';setTimeout(()=>l.remove(),550)}};scene.executeWhenReady(finishLoading);window.setTimeout(finishLoading,8000);
window.addEventListener('resize',()=>engine.resize());
if(import.meta.env.DEV){void (async()=>{const {SceneInstrumentation}=await import('@babylonjs/core/Instrumentation/sceneInstrumentation.js');const instrumentation=new SceneInstrumentation(scene);const panel=document.createElement('aside');panel.className='dev-performance';panel.hidden=true;panel.setAttribute('aria-label','Diagnóstico gráfico de desenvolvimento');document.querySelector('#game-shell')!.append(panel);window.addEventListener('keydown',e=>{if(e.code==='F3'&&!e.repeat){e.preventDefault();panel.hidden=!panel.hidden}});window.setInterval(()=>{if(panel.hidden)return;const fps=engine.getFps(),indices=scene.getActiveIndices(),memory=(performance as Performance&{memory?:{usedJSHeapSize:number}}).memory;panel.textContent='IUNA DEV · '+rendererBackend+' · '+currentQuality+'\n'+Math.round(fps)+' FPS · '+(fps?Math.round(1000/fps):0)+' ms/quadro\n'+instrumentation.drawCallsCounter.current+' draw calls · '+scene.getActiveMeshes().length+' meshes ativos\n'+Math.round(indices/3).toLocaleString('pt-BR')+' triângulos ativos · '+scene.textures.length+' texturas'+(memory?' · heap '+Math.round(memory.usedJSHeapSize/1048576)+' MB':'')},500)})()}
if(import.meta.env.DEV)(window as Window&{__IUNA_DEBUG__?:{scene:Scene;engine:typeof engine;backend:RendererBackend}}).__IUNA_DEBUG__={scene,engine,backend:rendererBackend};
function applyCoastalMaterialProfile(){
 const usePbr=['medium','high','ultra'].includes(currentQuality);
 for(const mesh of scene.meshes){
  if(mesh===ground)mesh.material=usePbr&&pbrMeadow?pbrMeadow:meadow;
  else if(mesh===beach||mesh.name==='Sculpted coastal dune with wind ripples')mesh.material=usePbr&&pbrSand?pbrSand:M.sand;
  else if(mesh===shallows)mesh.material=usePbr&&pbrWet?pbrWet:M.shallow;
  else if(mesh.name==='Layered sea-worn granite'||mesh.name==='Imbituba rocky shore outcrop')mesh.material=usePbr&&pbrGranite?pbrGranite:mesh.name==='Layered sea-worn granite'?M.rock:M.stone;
 }
}
async function upgradeCoastalPbr(){
 loadCoastalDetailMaps();
 if(pbrMeadow&&pbrSand&&pbrWet&&pbrGranite){applyCoastalMaterialProfile();return}
 try{
  const {PBRMaterial}=await import('@babylonjs/core/Materials/PBR/pbrMaterial.js');
  const create=(name:string,surface:keyof typeof coastSurfaces,color:Color3)=>{const maps=coastMaps[surface],m=new PBRMaterial(name,scene);m.albedoColor=color;m.albedoTexture=maps.base||null;m.bumpTexture=maps.normal||null;if(m.bumpTexture)m.bumpTexture.level=.52;m.metallicTexture=maps.roughness||null;m.useMetallnessFromMetallicTextureBlue=false;m.useRoughnessFromMetallicTextureGreen=true;m.metallic=0;m.roughness=.92;return m};
  pbrMeadow=create('PBR � restinga soil','meadow',Color3.White());pbrSand=create('PBR � coastal dry sand','dry',Color3.White());pbrWet=create('PBR � damp intertidal sand','wet',new Color3(.72,.86,.83));pbrGranite=create('PBR � weathered coastal granite','granite',Color3.White());
  applyCoastalMaterialProfile();
 }catch(error){console.warn('Materiais PBR costeiros indispon�veis; mantidos materiais de conting�ncia.',error)}
}
engine.runRenderLoop(()=>scene.render());hud();
}

void startGame().catch(error=>{
 console.error('Falha ao iniciar a cena 3D de IUNA.',error);
 const message=document.querySelector<HTMLElement>('#loading small');
 if(message)message.textContent='Não foi possível iniciar os gráficos neste navegador.';
});

