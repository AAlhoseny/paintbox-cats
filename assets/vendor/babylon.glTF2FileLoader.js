/*! Babylon.js 9.39.0 (glTF 2.0) | WebGL build, selected modules and formats, bundled and minified. Copyright 2023 The Babylon.js team | Apache-2.0, see LICENSE.txt */
import{N as kt,M as $,T as te,Q as he,V as G,B as cl,_ as Ge,a as ge,S as Ze,C as Oe,b as oe,L as wu,H as Vu,c as Ye,d as hs,O as ue,E as bt,e as se,D as ds,f as A,g as Pt,h as Bi,R as fl,i as ul,j as Ee,n as Ui,k as O,l as v,m as ku,o as Gu,p as hl,G as Hu,q as Ft,r as Re,s as je,t as dl,u as Je,A as Xu,U as _l,P as Wu,v as Gt,w as ml,F as Ke,x as we,y as de,z as zu,I as Zi,J as _s,K as Ht,W as Yu,X as Ku,Y as wi,Z as Ji,$ as k,a0 as gl,a1 as pl,a2 as X,a3 as W,a4 as Mt,a5 as He,a6 as it,a7 as z,a8 as Qu,a9 as qu,aa as El,ab as Tl,ac as Te,ad as ju,ae as Zu,af as Al,ag as Il,ah as Ju,ai as Sl,aj as $u,ak as eh,al as th,am as vl,an as ih,ao as Rl,ap as sh,aq as nh,ar as Cl,as as N,at as rh,au as Y,av as Ae,aw as Ie,ax as ah,ay as oh,az as lh,aA as ch,aB as fh,aC as uh,aD as hh,aE as dh,aF as _h,aG as mh,aH as gh,aI as ph,aJ as Eh,aK as Th,aL as ms,aM as Ah,aN as Ih,aO as Sh,aP as vh,aQ as Rh,aR as Ch,aS as xh,aT as Mh,aU as bh,aV as Dh,aW as Nh,aX as yh,aY as Oh,aZ as Lh,a_ as Ph,a$ as Fh,b0 as Bh,b1 as Uh,b2 as wh,b3 as Vh,b4 as kh,b5 as xl,b6 as Gh,b7 as Ml,b8 as Hh,b9 as Xh,ba as Wh,bb as zh,bc as Yh,bd as Kh}from"./babylon.js";class Qh{get resolve(){return this._resolve}get reject(){return this._reject}constructor(){this.promise=new Promise((e,t)=>{this._resolve=e,this._reject=t})}}var bl;class me extends kt{get _matrix(){return this._compose(),this._localMatrix}set _matrix(e){e.updateFlag===this._localMatrix.updateFlag&&!this._needToCompose||(this._needToCompose=!1,this._localMatrix.copyFrom(e),this._markAsDirtyAndDecompose())}constructor(e,t,i=null,s=null,n=null,l=null,r=null){super(e,t.getScene(),!1),this.name=e,this.children=[],this.animations=[],this._index=null,this._scalingDeterminant=1,this._needToDecompose=!0,this._needToCompose=!1,this._linkedTransformNode=null,this._waitingTransformNodeId=null,this._waitingTransformNodeUniqueId=null,this._skeleton=t,this._localMatrix=s?.clone()??$.Identity(),this._restMatrix=n??this._localMatrix.clone(),this._bindMatrix=l??this._localMatrix.clone(),this._index=r,this._absoluteMatrix=new $,this._absoluteBindMatrix=new $,this._absoluteInverseBindMatrix=new $,this._finalMatrix=new $,t.bones.push(this),this.setParent(i,!1),this._updateAbsoluteBindMatrices()}getClassName(){return"Bone"}getSkeleton(){return this._skeleton}get parent(){return this._parentNode}getParent(){return this.parent}getChildren(){return this.children}getIndex(){return this._index===null?this.getSkeleton().bones.indexOf(this):this._index}set parent(e){this.setParent(e)}setParent(e,t=!0){if(this.parent!==e){if(this.parent){const i=this.parent.children.indexOf(this);i!==-1&&this.parent.children.splice(i,1)}this._parentNode=e,this.parent&&this.parent.children.push(this),t&&this._updateAbsoluteBindMatrices(),this.markAsDirty()}}getLocalMatrix(){return this._compose(),this._localMatrix}getBindMatrix(){return this._bindMatrix}getBaseMatrix(){return this.getBindMatrix()}getRestMatrix(){return this._restMatrix}getRestPose(){return this.getRestMatrix()}setRestMatrix(e){this._restMatrix.copyFrom(e)}setRestPose(e){this.setRestMatrix(e)}getBindPose(){return this.getBindMatrix()}setBindMatrix(e){this.updateMatrix(e)}setBindPose(e){this.setBindMatrix(e)}getFinalMatrix(){return this._finalMatrix}getWorldMatrix(){return this.getFinalMatrix()}returnToRest(){if(this._linkedTransformNode){const e=te.Vector3[0],t=te.Quaternion[0],i=te.Vector3[1];this.getRestMatrix().decompose(e,t,i),this._linkedTransformNode.position.copyFrom(i),this._linkedTransformNode.rotationQuaternion=this._linkedTransformNode.rotationQuaternion??he.Identity(),this._linkedTransformNode.rotationQuaternion.copyFrom(t),this._linkedTransformNode.scaling.copyFrom(e)}else this._matrix=this._restMatrix}getAbsoluteInverseBindMatrix(){return this._absoluteInverseBindMatrix}getInvertedAbsoluteTransform(){return this.getAbsoluteInverseBindMatrix()}getAbsoluteMatrix(){return this._skeleton.computeAbsoluteMatrices(),this._absoluteMatrix}getAbsoluteTransform(){return this.getAbsoluteMatrix()}linkTransformNode(e){this._linkedTransformNode&&this._skeleton._numBonesWithLinkedTransformNode--,this._linkedTransformNode=e,this._linkedTransformNode&&this._skeleton._numBonesWithLinkedTransformNode++}getTransformNode(){return this._linkedTransformNode}get position(){return this._decompose(),this._localPosition}set position(e){this._decompose(),this._localPosition.copyFrom(e),this._markAsDirtyAndCompose()}get rotation(){return this.getRotation()}set rotation(e){this.setRotation(e)}get rotationQuaternion(){return this._decompose(),this._localRotation}set rotationQuaternion(e){this.setRotationQuaternion(e)}get scaling(){return this.getScale()}set scaling(e){this.setScale(e)}get animationPropertiesOverride(){return this._skeleton.animationPropertiesOverride}_decompose(){this._needToDecompose&&(this._needToDecompose=!1,this._localScaling||(this._localScaling=G.Zero(),this._localRotation=he.Zero(),this._localPosition=G.Zero()),this._localMatrix.decompose(this._localScaling,this._localRotation,this._localPosition))}_compose(){if(this._needToCompose){if(!this._localScaling){this._needToCompose=!1;return}this._needToCompose=!1,$.ComposeToRef(this._localScaling,this._localRotation,this._localPosition,this._localMatrix)}}updateMatrix(e,t=!0,i=!0){this._bindMatrix.copyFrom(e),t&&this._updateAbsoluteBindMatrices(),i?this._matrix=e:this.markAsDirty()}_updateAbsoluteBindMatrices(e,t=!0){if(e||(e=this._bindMatrix),this.parent?e.multiplyToRef(this.parent._absoluteBindMatrix,this._absoluteBindMatrix):this._absoluteBindMatrix.copyFrom(e),this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix),t)for(let i=0;i<this.children.length;i++)this.children[i]._updateAbsoluteBindMatrices();this._scalingDeterminant=this._absoluteBindMatrix.determinant()<0?-1:1}markAsDirty(){return this._currentRenderId++,this._childUpdateId++,this._skeleton._markAsDirty(),this}_markAsDirtyAndCompose(){this.markAsDirty(),this._needToCompose=!0}_markAsDirtyAndDecompose(){this.markAsDirty(),this._needToDecompose=!0}_updatePosition(e,t=0,i,s=!0){const n=this.getLocalMatrix();if(t==0)s?(n.addAtIndex(12,e.x),n.addAtIndex(13,e.y),n.addAtIndex(14,e.z)):n.setTranslationFromFloats(e.x,e.y,e.z);else{const l=me._TmpMats[0],r=me._TmpVecs[0];this.parent?(l.copyFrom(this.parent.getAbsoluteMatrix()),i&&l.multiplyToRef(i.getWorldMatrix(),l)):$.IdentityToRef(l),s&&l.setTranslationFromFloats(0,0,0),l.invert(),G.TransformCoordinatesToRef(e,l,r),s?(n.addAtIndex(12,r.x),n.addAtIndex(13,r.y),n.addAtIndex(14,r.z)):n.setTranslationFromFloats(r.x,r.y,r.z)}this._markAsDirtyAndDecompose()}translate(e,t=0,i){this._updatePosition(e,t,i,!0)}setPosition(e,t=0,i){this._updatePosition(e,t,i,!1)}setAbsolutePosition(e,t){this.setPosition(e,1,t)}scale(e,t,i,s=!1){const n=this.getLocalMatrix(),l=me._TmpMats[0];$.ScalingToRef(e,t,i,l),l.multiplyToRef(n,n),l.invert();for(const r of this.children){const o=r.getLocalMatrix();o.multiplyToRef(l,o),o.multiplyAtIndex(12,e),o.multiplyAtIndex(13,t),o.multiplyAtIndex(14,i),r._markAsDirtyAndDecompose()}if(this._markAsDirtyAndDecompose(),s)for(const r of this.children)r.scale(e,t,i,s)}setScale(e){this._decompose(),this._localScaling.copyFrom(e),this._markAsDirtyAndCompose()}getScale(){return this._decompose(),this._localScaling}getScaleToRef(e){this._decompose(),e.copyFrom(this._localScaling)}setYawPitchRoll(e,t,i,s=0,n){if(s===0){const o=me._TmpQuat;he.RotationYawPitchRollToRef(e,t,i,o),this.setRotationQuaternion(o,s,n);return}const l=me._TmpMats[0];if(!this._getAbsoluteInverseMatrixUnscaledToRef(l,n))return;const r=me._TmpMats[1];$.RotationYawPitchRollToRef(e,t,i,r),l.multiplyToRef(r,r),this._rotateWithMatrix(r,s,n)}rotate(e,t,i=0,s){const n=me._TmpMats[0];n.setTranslationFromFloats(0,0,0),$.RotationAxisToRef(e,t,n),this._rotateWithMatrix(n,i,s)}setAxisAngle(e,t,i=0,s){if(i===0){const r=me._TmpQuat;he.RotationAxisToRef(e,t,r),this.setRotationQuaternion(r,i,s);return}const n=me._TmpMats[0];if(!this._getAbsoluteInverseMatrixUnscaledToRef(n,s))return;const l=me._TmpMats[1];$.RotationAxisToRef(e,t,l),n.multiplyToRef(l,l),this._rotateWithMatrix(l,i,s)}setRotation(e,t=0,i){this.setYawPitchRoll(e.y,e.x,e.z,t,i)}setRotationQuaternion(e,t=0,i){if(t===0){this._decompose(),this._localRotation.copyFrom(e),this._markAsDirtyAndCompose();return}const s=me._TmpMats[0];if(!this._getAbsoluteInverseMatrixUnscaledToRef(s,i))return;const n=me._TmpMats[1];$.FromQuaternionToRef(e,n),s.multiplyToRef(n,n),this._rotateWithMatrix(n,t,i)}setRotationMatrix(e,t=0,i){if(t===0){const l=me._TmpQuat;he.FromRotationMatrixToRef(e,l),this.setRotationQuaternion(l,t,i);return}const s=me._TmpMats[0];if(!this._getAbsoluteInverseMatrixUnscaledToRef(s,i))return;const n=me._TmpMats[1];n.copyFrom(e),s.multiplyToRef(e,n),this._rotateWithMatrix(n,t,i)}_rotateWithMatrix(e,t=0,i){const s=this.getLocalMatrix(),n=s.m[12],l=s.m[13],r=s.m[14],o=this.getParent(),c=me._TmpMats[3],f=me._TmpMats[4];o&&t==1?(i?(c.copyFrom(i.getWorldMatrix()),o.getAbsoluteMatrix().multiplyToRef(c,c)):c.copyFrom(o.getAbsoluteMatrix()),f.copyFrom(c),f.invert(),s.multiplyToRef(c,s),s.multiplyToRef(e,s),s.multiplyToRef(f,s)):t==1&&i?(c.copyFrom(i.getWorldMatrix()),f.copyFrom(c),f.invert(),s.multiplyToRef(c,s),s.multiplyToRef(e,s),s.multiplyToRef(f,s)):s.multiplyToRef(e,s),s.setTranslationFromFloats(n,l,r),this._markAsDirtyAndDecompose()}_getAbsoluteInverseMatrixUnscaledToRef(e,t){const i=me._TmpMats[2];return e.copyFrom(this.getAbsoluteMatrix()),t?(e.multiplyToRef(t.getWorldMatrix(),e),$.ScalingToRef(t.scaling.x,t.scaling.y,t.scaling.z,i)):$.IdentityToRef(i),e.invert(),isNaN(e.m[0])?!1:(i.multiplyAtIndex(0,this._scalingDeterminant),e.multiplyToRef(i,e),!0)}getPosition(e=0,t=null){const i=G.Zero();return this.getPositionToRef(e,t,i),i}getPositionToRef(e=0,t,i){if(e==0){const s=this.getLocalMatrix();i.x=s.m[12],i.y=s.m[13],i.z=s.m[14]}else{const s=me._TmpMats[0].copyFrom(this.getAbsoluteMatrix());t&&s.multiplyToRef(t.getWorldMatrix(),s),i.x=s.m[12],i.y=s.m[13],i.z=s.m[14]}}getAbsolutePosition(e=null){const t=G.Zero();return this.getPositionToRef(1,e,t),t}getAbsolutePositionToRef(e,t){this.getPositionToRef(1,e,t)}computeAbsoluteMatrices(){if(this._compose(),this.parent)this._localMatrix.multiplyToRef(this.parent._absoluteMatrix,this._absoluteMatrix);else{this._absoluteMatrix.copyFrom(this._localMatrix);const i=this._skeleton.getPoseMatrix();i&&this._absoluteMatrix.multiplyToRef(i,this._absoluteMatrix)}const e=this.children,t=e.length;for(let i=0;i<t;i++)e[i].computeAbsoluteMatrices()}computeAbsoluteTransforms(){this.computeAbsoluteMatrices()}getDirection(e,t=null){const i=G.Zero();return this.getDirectionToRef(e,t,i),i}getDirectionToRef(e,t=null,i){const s=me._TmpMats[0].copyFrom(this.getAbsoluteMatrix());t&&s.multiplyToRef(t.getWorldMatrix(),s),G.TransformNormalToRef(e,s,i),i.normalize()}getRotation(e=0,t=null){const i=G.Zero();return this.getRotationToRef(e,t,i),i}getRotationToRef(e=0,t=null,i){const s=me._TmpQuat;this.getRotationQuaternionToRef(e,t,s),s.toEulerAnglesToRef(i)}getRotationQuaternion(e=0,t=null){const i=he.Identity();return this.getRotationQuaternionToRef(e,t,i),i}getRotationQuaternionToRef(e=0,t=null,i){if(e==0)this._decompose(),i.copyFrom(this._localRotation);else{const s=me._TmpMats[0],n=this.getAbsoluteMatrix();t?n.multiplyToRef(t.getWorldMatrix(),s):s.copyFrom(n),s.multiplyAtIndex(0,this._scalingDeterminant),s.multiplyAtIndex(1,this._scalingDeterminant),s.multiplyAtIndex(2,this._scalingDeterminant),s.decompose(void 0,i,void 0)}}getRotationMatrix(e=0,t){const i=$.Identity();return this.getRotationMatrixToRef(e,t,i),i}getRotationMatrixToRef(e=0,t,i){if(e==0)this.getLocalMatrix().getRotationMatrixToRef(i);else{const s=me._TmpMats[0],n=this.getAbsoluteMatrix();t?n.multiplyToRef(t.getWorldMatrix(),s):s.copyFrom(n),s.multiplyAtIndex(0,this._scalingDeterminant),s.multiplyAtIndex(1,this._scalingDeterminant),s.multiplyAtIndex(2,this._scalingDeterminant),s.getRotationMatrixToRef(i)}}getAbsolutePositionFromLocal(e,t=null){const i=G.Zero();return this.getAbsolutePositionFromLocalToRef(e,t,i),i}getAbsolutePositionFromLocalToRef(e,t=null,i){const s=me._TmpMats[0].copyFrom(this.getAbsoluteMatrix());t&&s.multiplyToRef(t.getWorldMatrix(),s),G.TransformCoordinatesToRef(e,s,i)}getLocalPositionFromAbsolute(e,t=null){const i=G.Zero();return this.getLocalPositionFromAbsoluteToRef(e,t,i),i}getLocalPositionFromAbsoluteToRef(e,t=null,i){const s=me._TmpMats[0].copyFrom(this.getAbsoluteMatrix());t&&s.multiplyToRef(t.getWorldMatrix(),s),s.invert(),G.TransformCoordinatesToRef(e,s,i)}setCurrentPoseAsRest(){this.setRestMatrix(this.getLocalMatrix())}dispose(){this._linkedTransformNode=null;const e=this._skeleton.bones.indexOf(this);if(e!==-1&&this._skeleton.bones.splice(e,1),this._parentNode&&this._parentNode.children){const t=this._parentNode.children,i=t.indexOf(this);i!==-1&&t.splice(i,1)}super.dispose()}}me._TmpVecs=cl(2,G.Zero),me._TmpQuat=he.Identity(),me._TmpMats=cl(5,$.Identity),(bl=me.prototype).copyAnimationRange??(bl.copyAnimationRange=Ge("Bone","copyAnimationRange"));let $i=!1;class ht extends ge{constructor(e,t,i,s,n,l=!0,r=!1,o=3,c=0,f,u,d,_){const g=$i;$i=!1,super(null,n,!l,r,void 0,void 0,void 0,void 0,void 0,void 0,void 0,void 0,f),this.format=s,this._engine&&(!this._engine._caps.textureFloatLinearFiltering&&c===1&&(o=1),!this._engine._caps.textureHalfFloatLinearFiltering&&c===2&&(o=1),g||(this._texture=this._engine.createRawTexture(e,t,i,s,l,r,o,null,c,f??0,u??!1,_)),this.wrapU=ge.CLAMP_ADDRESSMODE,this.wrapV=ge.CLAMP_ADDRESSMODE,this._waitingForData=!!d&&!e)}update(e){this.updateMipLevel(e,0)}updateMipLevel(e,t){this._getEngine().updateRawTexture(this._texture,e,this._texture.format,this._texture.invertY,null,this._texture.type,this._texture._useSRGBBuffer,t),this._waitingForData=!1}clone(){const e=this._texture;if(!e)return super.clone();e.incrementReferences();let t=null;try{const i=Ze.Clone(()=>{const{width:s,height:n,generateMipMaps:l,type:r,_creationFlags:o}=e,c=this.format,f=this.getScene()??this._getEngine(),u=this._invertY,d=this.samplingMode,_=this._useSRGBBuffer;$i=!0;try{t=new ht(null,s,n,c,f,l,u,d,r,o,_)}finally{$i=!1}return t},this,{excludedProperties:["irradianceTexture","uniqueId"]});return i._texture=e,i}catch(i){try{t?.dispose()}finally{e.dispose()}throw i}}isReady(){return super.isReady()&&!this._waitingForData}static CreateLuminanceTexture(e,t,i,s,n=!0,l=!1,r=3){return new ht(e,t,i,1,s,n,l,r)}static CreateLuminanceAlphaTexture(e,t,i,s,n=!0,l=!1,r=3){return new ht(e,t,i,2,s,n,l,r)}static CreateAlphaTexture(e,t,i,s,n=!0,l=!1,r=3){return new ht(e,t,i,0,s,n,l,r)}static CreateRGBTexture(e,t,i,s,n=!0,l=!1,r=3,o=0,c=0,f=!1){return new ht(e,t,i,4,s,n,l,r,o,c,f)}static CreateRGBATexture(e,t,i,s,n=!0,l=!1,r=3,o=0,c=0,f=!1,u=!1){return new ht(e,t,i,5,s,n,l,r,o,c,f,u)}static CreateRGBAStorageTexture(e,t,i,s,n=!0,l=!1,r=3,o=0,c=!1){return new ht(e,t,i,5,s,n,l,r,o,1,c)}static CreateRTexture(e,t,i,s,n=!0,l=!1,r=ge.TRILINEAR_SAMPLINGMODE,o=1){return new ht(e,t,i,6,s,n,l,r,o)}static CreateRStorageTexture(e,t,i,s,n=!0,l=!1,r=ge.TRILINEAR_SAMPLINGMODE,o=1){return new ht(e,t,i,6,s,n,l,r,o,1)}}class Wi{constructor(e,t,i){this.name=e,this.from=t,this.to=i}clone(){return new Wi(this.name,this.from,this.to)}}const Dl=Object.freeze(new he(0,0,0,0)),Nl=Object.freeze(G.Zero()),yl=Object.freeze(Ye.Zero()),Ol=Object.freeze(hs.Zero()),Ll=Object.freeze(oe.Black()),Pl=Object.freeze(new Oe(0,0,0,0)),_t={key:0,repeatCount:0,loopMode:2};class V{static _PrepareAnimation(e,t,i,s,n,l,r,o){let c;if(!isNaN(parseFloat(n))&&isFinite(n)?c=V.ANIMATIONTYPE_FLOAT:n instanceof he?c=V.ANIMATIONTYPE_QUATERNION:n instanceof G?c=V.ANIMATIONTYPE_VECTOR3:n instanceof Ye?c=V.ANIMATIONTYPE_VECTOR2:n instanceof oe?c=V.ANIMATIONTYPE_COLOR3:n instanceof Oe?c=V.ANIMATIONTYPE_COLOR4:n instanceof hs&&(c=V.ANIMATIONTYPE_SIZE),c==null)return null;const f=new V(e,t,i,c,r),u=[{frame:0,value:n},{frame:s,value:l}];return f.setKeys(u),o!==void 0&&f.setEasingFunction(o),f}get runtimeAnimations(){return this._runtimeAnimations}get hasRunningRuntimeAnimations(){for(const e of this._runtimeAnimations)if(!e.isStopped())return!0;return!1}constructor(e,t,i,s,n,l){this.name=e,this.targetProperty=t,this.framePerSecond=i,this.dataType=s,this.loopMode=n,this.enableBlending=l,this._easingFunction=null,this._runtimeAnimations=new Array,this._events=new Array,this.blendingSpeed=.01,this._ranges={},this._coreAnimation=null,this.targetPropertyPath=t.split("."),this.dataType=s,this.loopMode=n===void 0?V.ANIMATIONLOOPMODE_CYCLE:n,this.uniqueId=V._UniqueIdGenerator++}toString(e){let t="Name: "+this.name+", property: "+this.targetProperty;if(t+=", datatype: "+["Float","Vector3","Quaternion","Matrix","Color3","Vector2"][this.dataType],t+=", nKeys: "+(this._keys?this._keys.length:"none"),t+=", nRanges: "+(this._ranges?Object.keys(this._ranges).length:"none"),e){t+=", Ranges: {";let i=!0;for(const s in this._ranges)i||(t+=", "),i=!1,t+=s;t+="}"}return t}addEvent(e){this._events.push(e),this._events.sort((t,i)=>t.frame-i.frame)}removeEvents(e){for(let t=0;t<this._events.length;t++)this._events[t].frame===e&&(this._events.splice(t,1),t--)}getEvents(){return this._events}createRange(e,t,i){this._ranges[e]||(this._ranges[e]=new Wi(e,t,i))}deleteRange(e,t=!0){const i=this._ranges[e];if(i){if(t){const s=i.from,n=i.to;for(let l=this._keys.length-1;l>=0;l--)this._keys[l].frame>=s&&this._keys[l].frame<=n&&this._keys.splice(l,1)}this._ranges[e]=null}}getRange(e){return this._ranges[e]}getKeys(){return this._keys}getHighestFrame(){let e=0;for(let t=0,i=this._keys.length;t<i;t++)e<this._keys[t].frame&&(e=this._keys[t].frame);return e}getEasingFunction(){return this._easingFunction}setEasingFunction(e){this._easingFunction=e}floatInterpolateFunction(e,t,i){return wu(e,t,i)}floatInterpolateFunctionWithTangents(e,t,i,s,n){return Vu(e,t,i,s,n)}quaternionInterpolateFunction(e,t,i){return he.Slerp(e,t,i)}quaternionInterpolateFunctionWithTangents(e,t,i,s,n){return he.Hermite(e,t,i,s,n).normalize()}vector3InterpolateFunction(e,t,i){return G.Lerp(e,t,i)}vector3InterpolateFunctionWithTangents(e,t,i,s,n){return G.Hermite(e,t,i,s,n)}vector2InterpolateFunction(e,t,i){return Ye.Lerp(e,t,i)}vector2InterpolateFunctionWithTangents(e,t,i,s,n){return Ye.Hermite(e,t,i,s,n)}sizeInterpolateFunction(e,t,i){return hs.Lerp(e,t,i)}color3InterpolateFunction(e,t,i){return oe.Lerp(e,t,i)}color3InterpolateFunctionWithTangents(e,t,i,s,n){return oe.Hermite(e,t,i,s,n)}color4InterpolateFunction(e,t,i){return Oe.Lerp(e,t,i)}color4InterpolateFunctionWithTangents(e,t,i,s,n){return Oe.Hermite(e,t,i,s,n)}_getKeyValue(e){return typeof e=="function"?e():e}evaluate(e){return _t.key=0,this._interpolate(e,_t)}_interpolate(e,t,i=!1){if(t.loopMode===V.ANIMATIONLOOPMODE_CONSTANT&&t.repeatCount>0)return t.highLimitValue.clone?t.highLimitValue.clone():t.highLimitValue;const s=this._keys;let n;if(this._coreAnimation)n=this._coreAnimation._key;else{const g=s.length;for(n=t.key;n>=0&&e<s[n].frame;)--n;for(;n+1<=g-1&&e>=s[n+1].frame;)++n;if(t.key=n,n<0)return i?void 0:this._getKeyValue(s[0].value);if(n+1>g-1)return i?void 0:this._getKeyValue(s[g-1].value);this._key=n}const l=s[n],r=s[n+1];if(i&&(e===l.frame||e===r.frame))return;const o=this._getKeyValue(l.value),c=this._getKeyValue(r.value);if(l.interpolation===1)return r.frame>e?o:c;const f=l.outTangent!==void 0&&r.inTangent!==void 0,u=r.frame-l.frame;let d=(e-l.frame)/u;const _=l.easingFunction||this.getEasingFunction();switch(_&&(d=_.ease(d)),this.dataType){case V.ANIMATIONTYPE_FLOAT:{const g=f?this.floatInterpolateFunctionWithTangents(o,l.outTangent*u,c,r.inTangent*u,d):this.floatInterpolateFunction(o,c,d);switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return g;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return(t.offsetValue??0)*t.repeatCount+g}break}case V.ANIMATIONTYPE_QUATERNION:{const g=f?this.quaternionInterpolateFunctionWithTangents(o,l.outTangent.scale(u),c,r.inTangent.scale(u),d):this.quaternionInterpolateFunction(o,c,d);switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return g;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return g.addInPlace((t.offsetValue||Dl).scale(t.repeatCount))}return g}case V.ANIMATIONTYPE_VECTOR3:{const g=f?this.vector3InterpolateFunctionWithTangents(o,l.outTangent.scale(u),c,r.inTangent.scale(u),d):this.vector3InterpolateFunction(o,c,d);switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return g;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return g.add((t.offsetValue||Nl).scale(t.repeatCount))}break}case V.ANIMATIONTYPE_VECTOR2:{const g=f?this.vector2InterpolateFunctionWithTangents(o,l.outTangent.scale(u),c,r.inTangent.scale(u),d):this.vector2InterpolateFunction(o,c,d);switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return g;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return g.add((t.offsetValue||yl).scale(t.repeatCount))}break}case V.ANIMATIONTYPE_SIZE:{switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return this.sizeInterpolateFunction(o,c,d);case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return this.sizeInterpolateFunction(o,c,d).add((t.offsetValue||Ol).scale(t.repeatCount))}break}case V.ANIMATIONTYPE_COLOR3:{const g=f?this.color3InterpolateFunctionWithTangents(o,l.outTangent.scale(u),c,r.inTangent.scale(u),d):this.color3InterpolateFunction(o,c,d);switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return g;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return g.add((t.offsetValue||Ll).scale(t.repeatCount))}break}case V.ANIMATIONTYPE_COLOR4:{const g=f?this.color4InterpolateFunctionWithTangents(o,l.outTangent.scale(u),c,r.inTangent.scale(u),d):this.color4InterpolateFunction(o,c,d);switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return g;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return g.add((t.offsetValue||Pl).scale(t.repeatCount))}break}case V.ANIMATIONTYPE_MATRIX:{switch(t.loopMode){case V.ANIMATIONLOOPMODE_CYCLE:case V.ANIMATIONLOOPMODE_CONSTANT:case V.ANIMATIONLOOPMODE_YOYO:return V.AllowMatricesInterpolation?this.matrixInterpolateFunction(o,c,d,t.workValue):o;case V.ANIMATIONLOOPMODE_RELATIVE:case V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT:return o}break}}return 0}matrixInterpolateFunction(e,t,i,s){return V.AllowMatrixDecomposeForInterpolation?s?($.DecomposeLerpToRef(e,t,i,s),s):$.DecomposeLerp(e,t,i):s?($.LerpToRef(e,t,i,s),s):$.Lerp(e,t,i)}clone(e=!1){const t=new V(this.name,this.targetPropertyPath.join("."),this.framePerSecond,this.dataType,this.loopMode);if(t.enableBlending=this.enableBlending,t.blendingSpeed=this.blendingSpeed,this._keys&&t.setKeys(this._keys,!1,e),this._ranges){t._ranges={};for(const i in this._ranges){const s=this._ranges[i];s&&(t._ranges[i]=s.clone())}}return t}setKeys(e,t=!1,i=!1){if(t)this._keys=e;else if(this._keys=e.slice(0),i)for(let s=0;s<this._keys.length;s++){const n=this._keys[s];this._keys[s]={frame:n.frame,value:n.value.clone?n.value.clone():n.value,inTangent:n.inTangent&&n.inTangent.clone?n.inTangent.clone():n.inTangent,outTangent:n.outTangent&&n.outTangent.clone?n.outTangent.clone():n.outTangent,interpolation:n.interpolation,lockedTangent:n.lockedTangent,easingFunction:n.easingFunction}}}createKeyForFrame(e){_t.key=0;const t=this._interpolate(e,_t,!0);if(!t)return this._keys[_t.key].frame===e?_t.key:_t.key+1;const i={frame:e,value:t.clone?t.clone():t};return this._keys.splice(_t.key+1,0,i),_t.key+1}serialize(){const e={};e.name=this.name,e.property=this.targetProperty,e.framePerSecond=this.framePerSecond,e.dataType=this.dataType,e.loopBehavior=this.loopMode,e.enableBlending=this.enableBlending,e.blendingSpeed=this.blendingSpeed;const t=this.dataType;e.keys=[];const i=this.getKeys();for(let s=0;s<i.length;s++){const n=i[s],l={};switch(l.frame=n.frame,t){case V.ANIMATIONTYPE_FLOAT:l.values=[n.value],n.inTangent!==void 0&&l.values.push(n.inTangent),n.outTangent!==void 0&&(n.inTangent===void 0&&l.values.push(void 0),l.values.push(n.outTangent)),n.interpolation!==void 0&&(n.inTangent===void 0&&l.values.push(void 0),n.outTangent===void 0&&l.values.push(void 0),l.values.push(n.interpolation));break;case V.ANIMATIONTYPE_QUATERNION:case V.ANIMATIONTYPE_MATRIX:case V.ANIMATIONTYPE_VECTOR3:case V.ANIMATIONTYPE_COLOR3:case V.ANIMATIONTYPE_COLOR4:l.values=n.value.asArray(),n.inTangent!=null&&l.values.push(n.inTangent.asArray()),n.outTangent!=null&&(n.inTangent===void 0&&l.values.push(void 0),l.values.push(n.outTangent.asArray())),n.interpolation!==void 0&&(n.inTangent===void 0&&l.values.push(void 0),n.outTangent===void 0&&l.values.push(void 0),l.values.push(n.interpolation));break}e.keys.push(l)}e.ranges=[];for(const s in this._ranges){const n=this._ranges[s];if(!n)continue;const l={};l.name=s,l.from=n.from,l.to=n.to,e.ranges.push(l)}return e}static _UniversalLerp(e,t,i){const s=e.constructor;return s.Lerp?s.Lerp(e,t,i):s.Slerp?s.Slerp(e,t,i):e.toFixed?e*(1-i)+i*t:t}}V._UniqueIdGenerator=0,V.AllowMatricesInterpolation=!1,V.AllowMatrixDecomposeForInterpolation=!0,V.InheritOriginalValueFromActiveAnimations=!1,V.SnippetUrl="https://snippet.babylonjs.com",V.ANIMATIONTYPE_FLOAT=0,V.ANIMATIONTYPE_VECTOR3=1,V.ANIMATIONTYPE_QUATERNION=2,V.ANIMATIONTYPE_MATRIX=3,V.ANIMATIONTYPE_COLOR3=4,V.ANIMATIONTYPE_COLOR4=7,V.ANIMATIONTYPE_VECTOR2=5,V.ANIMATIONTYPE_SIZE=6,V.ANIMATIONLOOPMODE_RELATIVE=0,V.ANIMATIONLOOPMODE_CYCLE=1,V.ANIMATIONLOOPMODE_CONSTANT=2,V.ANIMATIONLOOPMODE_YOYO=4,V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT=5;function Fl(a,e,t,i=!1,s){let n;typeof e=="object"?n=e:n={referenceFrame:e??0,range:t,cloneOriginalAnimation:i,clonedAnimationName:s};let l=a;n.cloneOriginalAnimation&&(l=a.clone(),l.name=n.clonedAnimationName||l.name);const r=l.getKeys();if(!r.length)return l;const o=n.referenceFrame&&n.referenceFrame>=0?n.referenceFrame:0;let c=0;const f=r[0];let u=r.length-1;const d=r[u],_={referenceValue:f.value,referencePosition:te.Vector3[0],referenceQuaternion:te.Quaternion[0],referenceScaling:te.Vector3[1],keyPosition:te.Vector3[2],keyQuaternion:te.Quaternion[1],keyScaling:te.Vector3[3]};let g=f.frame,E=d.frame;if(n.range){const p=l.getRange(n.range);p&&(g=p.from,E=p.to)}else g=n.fromFrame??g,E=n.toFrame??E;g!==f.frame&&(c=l.createKeyForFrame(g)),E!==d.frame&&(u=l.createKeyForFrame(E));const m=l.getKeys();if(m.length===1){const p=l._getKeyValue(m[0].value);_.referenceValue=p.clone?p.clone():p}else if(o<=f.frame){const p=l._getKeyValue(f.value);_.referenceValue=p.clone?p.clone():p}else if(o>=d.frame){const p=l._getKeyValue(d.value);_.referenceValue=p.clone?p.clone():p}else{_t.key=0;const p=l._interpolate(o,_t);_.referenceValue=p.clone?p.clone():p}l.dataType===V.ANIMATIONTYPE_QUATERNION?_.referenceValue.normalize().conjugateInPlace():l.dataType===V.ANIMATIONTYPE_MATRIX&&(_.referenceValue.decompose(_.referenceScaling,_.referenceQuaternion,_.referencePosition),_.referenceQuaternion.normalize().conjugateInPlace());let S=Number.MAX_VALUE;const C=n.clipKeys?[]:null;for(let p=c;p<=u;p++){let M=m[p];if((C||n.cloneOriginalAnimation)&&(M={frame:M.frame,value:M.value.clone?M.value.clone():M.value,inTangent:M.inTangent,outTangent:M.outTangent,interpolation:M.interpolation,lockedTangent:M.lockedTangent,easingFunction:M.easingFunction},C&&(S===Number.MAX_VALUE&&(S=M.frame),M.frame-=S,C.push(M))),!(p&&l.dataType!==V.ANIMATIONTYPE_FLOAT&&M.value===f.value))switch(l.dataType){case V.ANIMATIONTYPE_MATRIX:M.value.decompose(_.keyScaling,_.keyQuaternion,_.keyPosition),_.keyPosition.subtractInPlace(_.referencePosition),_.keyScaling.divideInPlace(_.referenceScaling),_.referenceQuaternion.multiplyToRef(_.keyQuaternion,_.keyQuaternion),$.ComposeToRef(_.keyScaling,_.keyQuaternion,_.keyPosition,M.value);break;case V.ANIMATIONTYPE_QUATERNION:_.referenceValue.multiplyToRef(M.value,M.value);break;case V.ANIMATIONTYPE_VECTOR2:case V.ANIMATIONTYPE_VECTOR3:case V.ANIMATIONTYPE_COLOR3:case V.ANIMATIONTYPE_COLOR4:M.value.subtractToRef(_.referenceValue,M.value);break;case V.ANIMATIONTYPE_SIZE:M.value.width-=_.referenceValue.width,M.value.height-=_.referenceValue.height;break;default:M.value-=_.referenceValue}}return C&&l.setKeys(C,!0),l}function Bl(a){const e=new V(a.name,a.property,a.framePerSecond,a.dataType,a.loopBehavior),t=a.dataType,i=[];let s,n;for(a.enableBlending&&(e.enableBlending=a.enableBlending),a.blendingSpeed&&(e.blendingSpeed=a.blendingSpeed),n=0;n<a.keys.length;n++){const l=a.keys[n];let r,o,c;switch(t){case V.ANIMATIONTYPE_FLOAT:s=l.values[0],l.values.length>=2&&(r=l.values[1]),l.values.length>=3&&(o=l.values[2]),l.values.length>=4&&(c=l.values[3]);break;case V.ANIMATIONTYPE_QUATERNION:if(s=he.FromArray(l.values),l.values.length>=8){const u=he.FromArray(l.values.slice(4,8));u.equals(he.Zero())||(r=u)}if(l.values.length>=12){const u=he.FromArray(l.values.slice(8,12));u.equals(he.Zero())||(o=u)}l.values.length>=13&&(c=l.values[12]);break;case V.ANIMATIONTYPE_MATRIX:s=$.FromArray(l.values),l.values.length>=17&&(c=l.values[16]);break;case V.ANIMATIONTYPE_COLOR3:s=oe.FromArray(l.values),l.values[3]&&(r=oe.FromArray(l.values[3])),l.values[4]&&(o=oe.FromArray(l.values[4])),l.values[5]&&(c=l.values[5]);break;case V.ANIMATIONTYPE_COLOR4:s=Oe.FromArray(l.values),l.values[4]&&(r=Oe.FromArray(l.values[4])),l.values[5]&&(o=Oe.FromArray(l.values[5])),l.values[6]&&(c=l.values[6]);break;case V.ANIMATIONTYPE_VECTOR3:default:s=G.FromArray(l.values),l.values[3]&&(r=G.FromArray(l.values[3])),l.values[4]&&(o=G.FromArray(l.values[4])),l.values[5]&&(c=l.values[5]);break}const f={};f.frame=l.frame,f.value=s,r!=null&&(f.inTangent=r),o!=null&&(f.outTangent=o),c!=null&&(f.interpolation=c),i.push(f)}if(e.setKeys(i),a.ranges)for(n=0;n<a.ranges.length;n++)s=a.ranges[n],e.createRange(s.name,s.from,s.to);return e}class fs{get useTextureToStoreBoneMatrices(){return this._useTextureToStoreBoneMatrices}set useTextureToStoreBoneMatrices(e){this._useTextureToStoreBoneMatrices=e,this._markAsDirty()}get animationPropertiesOverride(){return this._animationPropertiesOverride?this._animationPropertiesOverride:this._scene.animationPropertiesOverride}set animationPropertiesOverride(e){this._animationPropertiesOverride=e}get isUsingTextureForMatrices(){return this.useTextureToStoreBoneMatrices&&this._canUseTextureForBones}get uniqueId(){return this._uniqueId}constructor(e,t,i){this.name=e,this.id=t,this.bones=[],this.needInitialSkinMatrix=!1,this._isDirty=!0,this._meshesWithPoseMatrix=new Array,this._identity=$.Identity(),this._currentRenderId=-1,this._textureWidth=0,this._textureHeight=1,this._ranges={},this._absoluteTransformIsDirty=!0,this._canUseTextureForBones=!1,this._uniqueId=0,this._numBonesWithLinkedTransformNode=0,this._hasWaitingData=null,this._parentContainer=null,this.doNotSerialize=!1,this._useTextureToStoreBoneMatrices=!0,this._animationPropertiesOverride=null,this.onBeforeComputeObservable=new ue,this.metadata=null,this.bones=[],this._scene=i||bt.LastCreatedScene,this._uniqueId=this._scene.getUniqueId(),this._scene.addSkeleton(this),this._isDirty=!0;const s=this._scene.getEngine().getCaps();this._canUseTextureForBones=s.textureFloat&&s.maxVertexTextureImageUnits>0}getClassName(){return"Skeleton"}getChildren(){return this.bones.filter(e=>!e.getParent())}getTransformMatrices(e){if(this.needInitialSkinMatrix){if(!e)throw new Error("getTransformMatrices: When using the needInitialSkinMatrix flag, a mesh must be provided");return e._bonesTransformMatrices||this.prepare(!0),e._bonesTransformMatrices}return(!this._transformMatrices||this._isDirty)&&this.prepare(!this._transformMatrices),this._transformMatrices}getTransformMatrixTexture(e){return this.needInitialSkinMatrix&&e._transformMatrixTexture?e._transformMatrixTexture:this._transformMatrixTexture}getScene(){return this._scene}toString(e){let t=`Name: ${this.name}, nBones: ${this.bones.length}`;if(t+=`, nAnimationRanges: ${this._ranges?Object.keys(this._ranges).length:"none"}`,e){t+=", Ranges: {";let i=!0;for(const s in this._ranges)i&&(t+=", ",i=!1),t+=s;t+="}"}return t}getBoneIndexByName(e){for(let t=0,i=this.bones.length;t<i;t++)if(this.bones[t].name===e)return t;return-1}findBoneFromLinkedTransformNode(e){for(const t of this.bones)if(t._linkedTransformNode===e)return t;return null}findBoneFromLinkedTransformNodeName(e){for(const t of this.bones)if(t._linkedTransformNode&&t._linkedTransformNode.name===e)return t;return null}createAnimationRange(e,t,i){if(!this._ranges[e]){this._ranges[e]=new Wi(e,t,i);for(let s=0,n=this.bones.length;s<n;s++)this.bones[s].animations[0]&&this.bones[s].animations[0].createRange(e,t,i)}}deleteAnimationRange(e,t=!0){for(let i=0,s=this.bones.length;i<s;i++)this.bones[i].animations[0]&&this.bones[i].animations[0].deleteRange(e,t);this._ranges[e]=null}getAnimationRange(e){return this._ranges[e]||null}getAnimationRanges(){const e=[];let t;for(t in this._ranges)e.push(this._ranges[t]);return e}copyAnimationRange(e,t,i=!1){if(this._ranges[t]||!e.getAnimationRange(t))return!1;let s=!0;const n=this._getHighestAnimationFrame()+1,l={},r=e.bones;let o,c;for(c=0,o=r.length;c<o;c++)l[r[c].name]=r[c];this.bones.length!==r.length&&(se.Warn(`copyAnimationRange: this rig has ${this.bones.length} bones, while source as ${r.length}`),s=!1);const f=i&&this.dimensionsAtRest&&e.dimensionsAtRest?this.dimensionsAtRest.divide(e.dimensionsAtRest):null;for(c=0,o=this.bones.length;c<o;c++){const d=this.bones[c].name,_=l[d];_?s=s&&this.bones[c].copyAnimationRange(_,t,n,i,f):(se.Warn("copyAnimationRange: not same rig, missing source bone "+d),s=!1)}const u=e.getAnimationRange(t);return u&&(this._ranges[t]=new Wi(t,u.from+n,u.to+n)),s}returnToRest(){for(const e of this.bones)e._index!==-1&&e.returnToRest()}_getHighestAnimationFrame(){let e=0;for(let t=0,i=this.bones.length;t<i;t++)if(this.bones[t].animations[0]){const s=this.bones[t].animations[0].getHighestFrame();e<s&&(e=s)}return e}beginAnimation(e,t,i,s){const n=this.getAnimationRange(e);return n?this._scene.beginAnimation(this,n.from,n.to,t,i,s):null}static MakeAnimationAdditive(e,t=0,i){const s=e.getAnimationRange(i);if(!s)return null;const n=e._scene.getAllAnimatablesByTarget(e);let l=null;for(let o=0;o<n.length;o++){const c=n[o];if(c.fromFrame===s?.from&&c.toFrame===s?.to){l=c;break}}const r=e.getAnimatables();for(let o=0;o<r.length;o++){const f=r[o].animations;if(f)for(let u=0;u<f.length;u++)Fl(f[u],t,i)}return l&&(l.isAdditive=!0),e}_markAsDirty(){this._isDirty=!0,this._absoluteTransformIsDirty=!0}_registerMeshWithPoseMatrix(e){this._meshesWithPoseMatrix.push(e)}_unregisterMeshWithPoseMatrix(e){const t=this._meshesWithPoseMatrix.indexOf(e);t>-1&&this._meshesWithPoseMatrix.splice(t,1)}_computeTransformMatrices(e,t){this.onBeforeComputeObservable.notifyObservers(this);for(let i=0;i<this.bones.length;i++){const s=this.bones[i];s._childUpdateId++;const n=s.getParent();if(n?s.getLocalMatrix().multiplyToRef(n.getFinalMatrix(),s.getFinalMatrix()):t?s.getLocalMatrix().multiplyToRef(t,s.getFinalMatrix()):s.getFinalMatrix().copyFrom(s.getLocalMatrix()),s._index!==-1){const l=s._index===null?i:s._index;s.getAbsoluteInverseBindMatrix().multiplyToArray(s.getFinalMatrix(),e,l*16)}}this._identity.copyToArray(e,this.bones.length*16)}_computeTextureSize(){const e=4*(this.bones.length+1);let t=e,i=1;if(this.isUsingTextureForMatrices){const s=this.getScene().getEngine().getCaps().maxTextureSize&-4;s<t&&(t=s,i=Math.ceil(e/s))}return this._textureWidth=t,this._textureHeight=i,this._textureWidth*this._textureHeight*4}prepare(e=!1){if(!e){const i=this.getScene().getRenderId();if(this._currentRenderId===i)return;this._currentRenderId=i}if(this._numBonesWithLinkedTransformNode>0){for(const i of this.bones)if(i._linkedTransformNode){const s=i._linkedTransformNode;i.position=s.position,s.rotationQuaternion?i.rotationQuaternion=s.rotationQuaternion:i.rotation=s.rotation,i.scaling=s.scaling}}let t=null;if(this.needInitialSkinMatrix)for(const i of this._meshesWithPoseMatrix){const s=i.getPoseMatrix();let n=this._isDirty;if(t===null&&(t=this._computeTextureSize()),(!i._bonesTransformMatrices||i._bonesTransformMatrices.length!==t)&&(i._bonesTransformMatrices=new Float32Array(t),n=!0),!!n){if(this._synchronizedWithMesh!==i){this._synchronizedWithMesh=i;for(const l of this.bones)l.getParent()||(l.getBindMatrix().multiplyToRef(s,te.Matrix[1]),l._updateAbsoluteBindMatrices(te.Matrix[1]));if(this.isUsingTextureForMatrices){const l=i._transformMatrixTexture?.getSize(),r=l?l.width*l.height*4:0;(!i._transformMatrixTexture||r!==t)&&(i._transformMatrixTexture&&i._transformMatrixTexture.dispose(),i._transformMatrixTexture=ht.CreateRGBATexture(i._bonesTransformMatrices,this._textureWidth,this._textureHeight,this._scene,!1,!1,1,1))}}this._computeTransformMatrices(i._bonesTransformMatrices,s),this.isUsingTextureForMatrices&&i._transformMatrixTexture&&i._transformMatrixTexture.update(i._bonesTransformMatrices)}}else{if(!this._isDirty)return;t===null&&(t=this._computeTextureSize()),(!this._transformMatrices||this._transformMatrices.length!==t)&&(this._transformMatrices=new Float32Array(t),this.isUsingTextureForMatrices&&(this._transformMatrixTexture&&this._transformMatrixTexture.dispose(),this._transformMatrixTexture=ht.CreateRGBATexture(this._transformMatrices,this._textureWidth,this._textureHeight,this._scene,!1,!1,1,1))),this._computeTransformMatrices(this._transformMatrices,null),this.isUsingTextureForMatrices&&this._transformMatrixTexture&&this._transformMatrixTexture.update(this._transformMatrices)}this._isDirty=!1}getAnimatables(){if(!this._animatables||this._animatables.length!==this.bones.length){this._animatables=[];for(let e=0;e<this.bones.length;e++)this._animatables.push(this.bones[e])}return this._animatables}clone(e,t){const i=new fs(e,t||e,this._scene);i.needInitialSkinMatrix=this.needInitialSkinMatrix,i.metadata=this.metadata;for(let s=0;s<this.bones.length;s++){const n=this.bones[s];let l=null;const r=n.getParent();if(r){const c=this.bones.indexOf(r);l=i.bones[c]}const o=new me(n.name,i,l,n.getBindMatrix().clone(),n.getRestMatrix().clone());o._index=n._index,n._linkedTransformNode&&o.linkTransformNode(n._linkedTransformNode),ds.DeepCopy(n.animations,o.animations)}if(this._ranges){i._ranges={};for(const s in this._ranges){const n=this._ranges[s];n&&(i._ranges[s]=n.clone())}}return this._isDirty=!0,i.prepare(!0),i}enableBlending(e=.01){for(const t of this.bones)for(const i of t.animations)i.enableBlending=!0,i.blendingSpeed=e}dispose(){if(this._meshesWithPoseMatrix.length=0,this.metadata=null,this.getScene().stopAnimation(this),this.getScene().removeSkeleton(this),this._parentContainer){const e=this._parentContainer.skeletons.indexOf(this);e>-1&&this._parentContainer.skeletons.splice(e,1),this._parentContainer=null}this._transformMatrixTexture&&(this._transformMatrixTexture.dispose(),this._transformMatrixTexture=null)}serialize(){const e={};e.name=this.name,e.id=this.id,e.uniqueId=this.uniqueId,this.dimensionsAtRest&&(e.dimensionsAtRest=this.dimensionsAtRest.asArray()),e.bones=[],e.needInitialSkinMatrix=this.needInitialSkinMatrix,this.metadata&&(e.metadata=this.metadata);for(let t=0;t<this.bones.length;t++){const i=this.bones[t],s=i.getParent(),n={parentBoneIndex:s?this.bones.indexOf(s):-1,index:i.getIndex(),name:i.name,id:i.id,uniqueId:i.uniqueId,matrix:i.getBindMatrix().asArray(),rest:i.getRestMatrix().asArray(),linkedTransformNodeId:i.getTransformNode()?.id,linkedTransformNodeUniqueId:i.getTransformNode()?.uniqueId};e.bones.push(n),i.length&&(n.length=i.length),i.metadata&&(n.metadata=i.metadata),i.animations&&i.animations.length>0&&(n.animation=i.animations[0].serialize()),e.ranges=[];for(const l in this._ranges){const r=this._ranges[l];if(!r)continue;const o={};o.name=l,o.from=r.from,o.to=r.to,e.ranges.push(o)}}return e}static Parse(e,t){const i=new fs(e.name,e.id,t);e.dimensionsAtRest&&(i.dimensionsAtRest=G.FromArray(e.dimensionsAtRest)),i.needInitialSkinMatrix=e.needInitialSkinMatrix,e.metadata&&(i.metadata=e.metadata);let s;for(s=0;s<e.bones.length;s++){const n=e.bones[s],l=e.bones[s].index;let r=null;n.parentBoneIndex>-1&&(r=i.bones[n.parentBoneIndex]);const o=n.rest?$.FromArray(n.rest):null,c=new me(n.name,i,r,$.FromArray(n.matrix),o,null,l);n.id!==void 0&&n.id!==null&&(c.id=n.id),n.length&&(c.length=n.length),n.metadata&&(c.metadata=n.metadata),n.animation&&c.animations.push(Bl(n.animation)),n.linkedTransformNodeId!==void 0&&n.linkedTransformNodeId!==null&&(i._hasWaitingData=!0,c._waitingTransformNodeId=n.linkedTransformNodeId),n.linkedTransformNodeUniqueId!==void 0&&n.linkedTransformNodeUniqueId!==null&&(i._hasWaitingData=!0,c._waitingTransformNodeUniqueId=n.linkedTransformNodeUniqueId)}if(e.ranges)for(s=0;s<e.ranges.length;s++){const n=e.ranges[s];i.createAnimationRange(n.name,n.from,n.to)}return i}computeAbsoluteMatrices(e=!1){(this._absoluteTransformIsDirty||e)&&(this.bones[0].computeAbsoluteMatrices(),this._absoluteTransformIsDirty=!1)}computeAbsoluteTransforms(e=!1){this.computeAbsoluteMatrices(e)}getPoseMatrix(){let e=null;return this._meshesWithPoseMatrix.length>0&&(e=this._meshesWithPoseMatrix[0].getPoseMatrix()),e}sortBones(){const e=[],t=new Array(this.bones.length);for(let i=0;i<this.bones.length;i++)this._sortBones(i,e,t);this.bones=e}_sortBones(e,t,i){if(i[e])return;i[e]=!0;const s=this.bones[e];if(!s)return;s._index===void 0&&(s._index=e);const n=s.getParent();n&&this._sortBones(this.bones.indexOf(n),t,i),t.push(s)}setCurrentPoseAsRest(){for(const e of this.bones)e.setCurrentPoseAsRest()}}function gs(a,e,t){try{const i=a.next();i.done?e(i):i.value?i.value.then(()=>{i.value=void 0,e(i)},t):e(i)}catch(i){t(i)}}function qh(a=25){let e;return(t,i,s)=>{const n=performance.now();e===void 0||n-e>a?(e=n,setTimeout(()=>{gs(t,i,s)},0)):gs(t,i,s)}}function Ul(a,e,t,i,s){const n=()=>{let l;const r=o=>{o.done?t(o.value):l===void 0?l=!0:n()};do l=void 0,e(a,r,i),l===void 0&&(l=!1);while(l)};n()}function ps(a,e){let t;return Ul(a,gs,i=>t=i,i=>{throw i}),t}async function jh(a,e,t){return await new Promise((i,s)=>{Ul(a,e,i,s)})}function Zh(a,e){return(...t)=>ps(a(...t))}class Es{}let Xe=(()=>{var a;let e=[],t,i,s,n;return a=class{constructor(){this.uniqueId=0,this.metadata={},this._applyTo=Zh(this._applyToCoroutine.bind(this)),this.uniqueId=a._UniqueIdGenerator,a._UniqueIdGenerator++}set(r,o){switch(r.length||se.Warn(`Setting vertex data kind '${o}' with an empty array`),o){case A.PositionKind:this.positions=r;break;case A.NormalKind:this.normals=r;break;case A.TangentKind:this.tangents=r;break;case A.UVKind:this.uvs=r;break;case A.UV2Kind:this.uvs2=r;break;case A.UV3Kind:this.uvs3=r;break;case A.UV4Kind:this.uvs4=r;break;case A.UV5Kind:this.uvs5=r;break;case A.UV6Kind:this.uvs6=r;break;case A.ColorKind:this.colors=r;break;case A.MatricesIndicesKind:this.matricesIndices=r;break;case A.MatricesWeightsKind:this.matricesWeights=r;break;case A.MatricesIndicesExtraKind:this.matricesIndicesExtra=r;break;case A.MatricesWeightsExtraKind:this.matricesWeightsExtra=r;break}}applyToMesh(r,o){return this._applyTo(r,o,!1),this}applyToGeometry(r,o){return this._applyTo(r,o,!1),this}updateMesh(r){return this._update(r),this}updateGeometry(r){return this._update(r),this}*_applyToCoroutine(r,o=!1,c){if(this.positions&&(r.setVerticesData(A.PositionKind,this.positions,o),c&&(yield)),this.normals&&(r.setVerticesData(A.NormalKind,this.normals,o),c&&(yield)),this.tangents&&(r.setVerticesData(A.TangentKind,this.tangents,o),c&&(yield)),this.uvs&&(r.setVerticesData(A.UVKind,this.uvs,o),c&&(yield)),this.uvs2&&(r.setVerticesData(A.UV2Kind,this.uvs2,o),c&&(yield)),this.uvs3&&(r.setVerticesData(A.UV3Kind,this.uvs3,o),c&&(yield)),this.uvs4&&(r.setVerticesData(A.UV4Kind,this.uvs4,o),c&&(yield)),this.uvs5&&(r.setVerticesData(A.UV5Kind,this.uvs5,o),c&&(yield)),this.uvs6&&(r.setVerticesData(A.UV6Kind,this.uvs6,o),c&&(yield)),this.colors){const f=this.positions&&this.colors.length===this.positions.length?3:4;r.setVerticesData(A.ColorKind,this.colors,o,f),this.hasVertexAlpha&&r.hasVertexAlpha!==void 0&&(r.hasVertexAlpha=!0),c&&(yield)}if(this.matricesIndices&&(r.setVerticesData(A.MatricesIndicesKind,this.matricesIndices,o),c&&(yield)),this.matricesWeights&&(r.setVerticesData(A.MatricesWeightsKind,this.matricesWeights,o),c&&(yield)),this.matricesIndicesExtra&&(r.setVerticesData(A.MatricesIndicesExtraKind,this.matricesIndicesExtra,o),c&&(yield)),this.matricesWeightsExtra&&(r.setVerticesData(A.MatricesWeightsExtraKind,this.matricesWeightsExtra,o),c&&(yield)),this.indices?(r.setIndices(this.indices,null,o),c&&(yield)):r.setIndices([],null),r.subMeshes&&this.materialInfos&&this.materialInfos.length>1){const f=r;f.subMeshes=[];for(const u of this.materialInfos)new Pt(u.materialIndex,u.verticesStart,u.verticesCount,u.indexStart,u.indexCount,f)}return this}_update(r,o,c){return this.positions&&r.updateVerticesData(A.PositionKind,this.positions,o,c),this.normals&&r.updateVerticesData(A.NormalKind,this.normals,o,c),this.tangents&&r.updateVerticesData(A.TangentKind,this.tangents,o,c),this.uvs&&r.updateVerticesData(A.UVKind,this.uvs,o,c),this.uvs2&&r.updateVerticesData(A.UV2Kind,this.uvs2,o,c),this.uvs3&&r.updateVerticesData(A.UV3Kind,this.uvs3,o,c),this.uvs4&&r.updateVerticesData(A.UV4Kind,this.uvs4,o,c),this.uvs5&&r.updateVerticesData(A.UV5Kind,this.uvs5,o,c),this.uvs6&&r.updateVerticesData(A.UV6Kind,this.uvs6,o,c),this.colors&&r.updateVerticesData(A.ColorKind,this.colors,o,c),this.matricesIndices&&r.updateVerticesData(A.MatricesIndicesKind,this.matricesIndices,o,c),this.matricesWeights&&r.updateVerticesData(A.MatricesWeightsKind,this.matricesWeights,o,c),this.matricesIndicesExtra&&r.updateVerticesData(A.MatricesIndicesExtraKind,this.matricesIndicesExtra,o,c),this.matricesWeightsExtra&&r.updateVerticesData(A.MatricesWeightsExtraKind,this.matricesWeightsExtra,o,c),this.indices&&r.setIndices(this.indices,null),this}static _TransformVector3Coordinates(r,o,c=0,f=r.length){const u=te.Vector3[0],d=te.Vector3[1];for(let _=c;_<c+f;_+=3)G.FromArrayToRef(r,_,u),G.TransformCoordinatesToRef(u,o,d),r[_]=d.x,r[_+1]=d.y,r[_+2]=d.z}static _TransformVector3Normals(r,o,c=0,f=r.length){const u=te.Vector3[0],d=te.Vector3[1];for(let _=c;_<c+f;_+=3)G.FromArrayToRef(r,_,u),G.TransformNormalToRef(u,o,d),r[_]=d.x,r[_+1]=d.y,r[_+2]=d.z}static _TransformVector4Normals(r,o,c=0,f=r.length){const u=te.Vector4[0],d=te.Vector4[1];for(let _=c;_<c+f;_+=4)Bi.FromArrayToRef(r,_,u),Bi.TransformNormalToRef(u,o,d),r[_]=d.x,r[_+1]=d.y,r[_+2]=d.z,r[_+3]=d.w}static _FlipFaces(r,o=0,c=r.length){for(let f=o;f<o+c;f+=3){const u=r[f+1];r[f+1]=r[f+2],r[f+2]=u}}transform(r){const o=r.determinant()<0;return this.positions&&a._TransformVector3Coordinates(this.positions,r),this.normals&&a._TransformVector3Normals(this.normals,r),this.tangents&&a._TransformVector4Normals(this.tangents,r),o&&this.indices&&a._FlipFaces(this.indices),this}splitBasedOnMaterialID(){if(!this.materialInfos||this.materialInfos.length<2)return[this];const r=[];for(const o of this.materialInfos){const c=new a;if(this.positions&&(c.positions=this.positions.slice(o.verticesStart*3,(o.verticesCount+o.verticesStart)*3)),this.normals&&(c.normals=this.normals.slice(o.verticesStart*3,(o.verticesCount+o.verticesStart)*3)),this.tangents&&(c.tangents=this.tangents.slice(o.verticesStart*4,(o.verticesCount+o.verticesStart)*4)),this.colors&&(c.colors=this.colors.slice(o.verticesStart*4,(o.verticesCount+o.verticesStart)*4)),this.uvs&&(c.uvs=this.uvs.slice(o.verticesStart*2,(o.verticesCount+o.verticesStart)*2)),this.uvs2&&(c.uvs2=this.uvs2.slice(o.verticesStart*2,(o.verticesCount+o.verticesStart)*2)),this.uvs3&&(c.uvs3=this.uvs3.slice(o.verticesStart*2,(o.verticesCount+o.verticesStart)*2)),this.uvs4&&(c.uvs4=this.uvs4.slice(o.verticesStart*2,(o.verticesCount+o.verticesStart)*2)),this.uvs5&&(c.uvs5=this.uvs5.slice(o.verticesStart*2,(o.verticesCount+o.verticesStart)*2)),this.uvs6&&(c.uvs6=this.uvs6.slice(o.verticesStart*2,(o.verticesCount+o.verticesStart)*2)),this.matricesIndices&&(c.matricesIndices=this.matricesIndices.slice(o.verticesStart*4,(o.verticesCount+o.verticesStart)*4)),this.matricesIndicesExtra&&(c.matricesIndicesExtra=this.matricesIndicesExtra.slice(o.verticesStart*4,(o.verticesCount+o.verticesStart)*4)),this.matricesWeights&&(c.matricesWeights=this.matricesWeights.slice(o.verticesStart*4,(o.verticesCount+o.verticesStart)*4)),this.matricesWeightsExtra&&(c.matricesWeightsExtra=this.matricesWeightsExtra.slice(o.verticesStart*4,(o.verticesCount+o.verticesStart)*4)),this.indices){c.indices=[];for(let u=o.indexStart;u<o.indexStart+o.indexCount;u++)c.indices.push(this.indices[u]-o.verticesStart)}const f=new Es;f.indexStart=0,f.indexCount=c.indices?c.indices.length:0,f.materialIndex=o.materialIndex,f.verticesStart=0,f.verticesCount=(c.positions?c.positions.length:0)/3,c.materialInfos=[f],r.push(c)}return r}merge(r,o=!1,c=!1,f=!1,u=!1){const d=Array.isArray(r)?r.map(_=>({vertexData:_})):[{vertexData:r}];return ps(this._mergeCoroutine(void 0,d,o,!1,c,f,u))}*_mergeCoroutine(r,o,c=!1,f,u,d=!1,_=!1){this._validate();let g=o.map(p=>p.vertexData),E=this;if(_)for(const p of g)p&&(p._validate(),!this.normals&&p.normals&&(this.normals=new Float32Array(this.positions.length)),!this.tangents&&p.tangents&&(this.tangents=new Float32Array(this.positions.length/3*4)),!this.uvs&&p.uvs&&(this.uvs=new Float32Array(this.positions.length/3*2)),!this.uvs2&&p.uvs2&&(this.uvs2=new Float32Array(this.positions.length/3*2)),!this.uvs3&&p.uvs3&&(this.uvs3=new Float32Array(this.positions.length/3*2)),!this.uvs4&&p.uvs4&&(this.uvs4=new Float32Array(this.positions.length/3*2)),!this.uvs5&&p.uvs5&&(this.uvs5=new Float32Array(this.positions.length/3*2)),!this.uvs6&&p.uvs6&&(this.uvs6=new Float32Array(this.positions.length/3*2)),!this.colors&&p.colors&&(this.colors=new Float32Array(this.positions.length/3*4),this.colors.fill(1)),!this.matricesIndices&&p.matricesIndices&&(this.matricesIndices=new Float32Array(this.positions.length/3*4)),!this.matricesWeights&&p.matricesWeights&&(this.matricesWeights=new Float32Array(this.positions.length/3*4)),!this.matricesIndicesExtra&&p.matricesIndicesExtra&&(this.matricesIndicesExtra=new Float32Array(this.positions.length/3*4)),!this.matricesWeightsExtra&&p.matricesWeightsExtra&&(this.matricesWeightsExtra=new Float32Array(this.positions.length/3*4)));for(const p of g)if(p){if(_)this.normals&&!p.normals&&(p.normals=new Float32Array(p.positions.length)),this.tangents&&!p.tangents&&(p.tangents=new Float32Array(p.positions.length/3*4)),this.uvs&&!p.uvs&&(p.uvs=new Float32Array(p.positions.length/3*2)),this.uvs2&&!p.uvs2&&(p.uvs2=new Float32Array(p.positions.length/3*2)),this.uvs3&&!p.uvs3&&(p.uvs3=new Float32Array(p.positions.length/3*2)),this.uvs4&&!p.uvs4&&(p.uvs4=new Float32Array(p.positions.length/3*2)),this.uvs5&&!p.uvs5&&(p.uvs5=new Float32Array(p.positions.length/3*2)),this.uvs6&&!p.uvs6&&(p.uvs6=new Float32Array(p.positions.length/3*2)),this.colors&&!p.colors&&(p.colors=new Float32Array(p.positions.length/3*4),p.colors.fill(1)),this.matricesIndices&&!p.matricesIndices&&(p.matricesIndices=new Float32Array(p.positions.length/3*4)),this.matricesWeights&&!p.matricesWeights&&(p.matricesWeights=new Float32Array(p.positions.length/3*4)),this.matricesIndicesExtra&&!p.matricesIndicesExtra&&(p.matricesIndicesExtra=new Float32Array(p.positions.length/3*4)),this.matricesWeightsExtra&&!p.matricesWeightsExtra&&(p.matricesWeightsExtra=new Float32Array(p.positions.length/3*4));else if(p._validate(),!this.normals!=!p.normals||!this.tangents!=!p.tangents||!this.uvs!=!p.uvs||!this.uvs2!=!p.uvs2||!this.uvs3!=!p.uvs3||!this.uvs4!=!p.uvs4||!this.uvs5!=!p.uvs5||!this.uvs6!=!p.uvs6||!this.colors!=!p.colors||!this.matricesIndices!=!p.matricesIndices||!this.matricesWeights!=!p.matricesWeights||!this.matricesIndicesExtra!=!p.matricesIndicesExtra||!this.matricesWeightsExtra!=!p.matricesWeightsExtra)throw new Error("Cannot merge vertex data that do not have the same set of attributes")}if(d){let p,M=0,R=0;const b=[];let D=null;const L=[];for(const B of this.splitBasedOnMaterialID())L.push({vertexData:B,transform:r});for(const B of o)if(B.vertexData)for(const F of B.vertexData.splitBasedOnMaterialID())L.push({vertexData:F,transform:B.transform});L.sort((B,F)=>{const j=B.vertexData.materialInfos?B.vertexData.materialInfos[0].materialIndex:0,ce=F.vertexData.materialInfos?F.vertexData.materialInfos[0].materialIndex:0;return j>ce?1:j===ce?0:-1});for(const B of L){const F=B.vertexData;if(F.materialInfos?p=F.materialInfos[0].materialIndex:p=0,D&&D.materialIndex===p)D.indexCount+=F.indices.length,D.verticesCount+=F.positions.length/3;else{const j=new Es;j.materialIndex=p,j.indexStart=M,j.indexCount=F.indices.length,j.verticesStart=R,j.verticesCount=F.positions.length/3,b.push(j),D=j}M+=F.indices.length,R+=F.positions.length/3}const H=L.splice(0,1)[0];E=H.vertexData,r=H.transform,g=L.map(B=>B.vertexData),o=L,this.materialInfos=b}const m=g.reduce((p,M)=>p+(M.indices?.length??0),E.indices?.length??0);let C=u||g.some(p=>p.indices===E.indices)?E.indices?.slice():E.indices;if(m>0){let p=C?.length??0;if(C||(C=new Array(m)),C.length!==m){if(Array.isArray(C))C.length=m;else{const R=c||C instanceof Uint32Array?new Uint32Array(m):new Uint16Array(m);R.set(C),C=R}r&&r.determinant()<0&&a._FlipFaces(C,0,p)}let M=E.positions?E.positions.length/3:0;for(const{vertexData:R,transform:b}of o)if(R.indices){for(let D=0;D<R.indices.length;D++)C[p+D]=R.indices[D]+M;b&&b.determinant()<0&&a._FlipFaces(C,p,R.indices.length),M+=R.positions.length/3,p+=R.indices.length,f&&(yield)}}return this.indices=C,this.positions=a._MergeElement(A.PositionKind,E.positions,r,o.map(p=>[p.vertexData.positions,p.transform])),f&&(yield),E.normals&&(this.normals=a._MergeElement(A.NormalKind,E.normals,r,o.map(p=>[p.vertexData.normals,p.transform])),f&&(yield)),E.tangents&&(this.tangents=a._MergeElement(A.TangentKind,E.tangents,r,o.map(p=>[p.vertexData.tangents,p.transform])),f&&(yield)),E.uvs&&(this.uvs=a._MergeElement(A.UVKind,E.uvs,r,o.map(p=>[p.vertexData.uvs,p.transform])),f&&(yield)),E.uvs2&&(this.uvs2=a._MergeElement(A.UV2Kind,E.uvs2,r,o.map(p=>[p.vertexData.uvs2,p.transform])),f&&(yield)),E.uvs3&&(this.uvs3=a._MergeElement(A.UV3Kind,E.uvs3,r,o.map(p=>[p.vertexData.uvs3,p.transform])),f&&(yield)),E.uvs4&&(this.uvs4=a._MergeElement(A.UV4Kind,E.uvs4,r,o.map(p=>[p.vertexData.uvs4,p.transform])),f&&(yield)),E.uvs5&&(this.uvs5=a._MergeElement(A.UV5Kind,E.uvs5,r,o.map(p=>[p.vertexData.uvs5,p.transform])),f&&(yield)),E.uvs6&&(this.uvs6=a._MergeElement(A.UV6Kind,E.uvs6,r,o.map(p=>[p.vertexData.uvs6,p.transform])),f&&(yield)),E.colors&&(this.colors=a._MergeElement(A.ColorKind,E.colors,r,o.map(p=>[p.vertexData.colors,p.transform])),(E.hasVertexAlpha!==void 0||o.some(p=>p.vertexData.hasVertexAlpha!==void 0))&&(this.hasVertexAlpha=E.hasVertexAlpha||o.some(p=>p.vertexData.hasVertexAlpha)),f&&(yield)),E.matricesIndices&&(this.matricesIndices=a._MergeElement(A.MatricesIndicesKind,E.matricesIndices,r,o.map(p=>[p.vertexData.matricesIndices,p.transform])),f&&(yield)),E.matricesWeights&&(this.matricesWeights=a._MergeElement(A.MatricesWeightsKind,E.matricesWeights,r,o.map(p=>[p.vertexData.matricesWeights,p.transform])),f&&(yield)),E.matricesIndicesExtra&&(this.matricesIndicesExtra=a._MergeElement(A.MatricesIndicesExtraKind,E.matricesIndicesExtra,r,o.map(p=>[p.vertexData.matricesIndicesExtra,p.transform])),f&&(yield)),E.matricesWeightsExtra&&(this.matricesWeightsExtra=a._MergeElement(A.MatricesWeightsExtraKind,E.matricesWeightsExtra,r,o.map(p=>[p.vertexData.matricesWeightsExtra,p.transform]))),this}static _MergeElement(r,o,c,f){const u=f.filter(g=>g[0]!==null&&g[0]!==void 0);if(!o&&u.length==0)return o;if(!o)return this._MergeElement(r,u[0][0],u[0][1],u.slice(1));const d=u.reduce((g,E)=>g+E[0].length,o.length),_=r===A.PositionKind?a._TransformVector3Coordinates:r===A.NormalKind?a._TransformVector3Normals:r===A.TangentKind?a._TransformVector4Normals:()=>{};if(o instanceof Float32Array){const g=new Float32Array(d);g.set(o),c&&_(g,c,0,o.length);let E=o.length;for(const[m,S]of u)g.set(m,E),S&&_(g,S,E,m.length),E+=m.length;return g}else{const g=new Array(d);for(let m=0;m<o.length;m++)g[m]=o[m];c&&_(g,c,0,o.length);let E=o.length;for(const[m,S]of u){for(let C=0;C<m.length;C++)g[E+C]=m[C];S&&_(g,S,E,m.length),E+=m.length}return g}}_validate(){if(!this.positions)throw new fl("Positions are required",ul.MeshInvalidPositionsError);const r=(f,u)=>{const d=ku(f);if(u.length%d!==0)throw new Error("The "+f+"s array count must be a multiple of "+d);return u.length/d},o=r(A.PositionKind,this.positions),c=(f,u)=>{const d=r(f,u);if(d!==o)throw new Error("The "+f+"s element count ("+d+") does not match the positions count ("+o+")")};this.normals&&c(A.NormalKind,this.normals),this.tangents&&c(A.TangentKind,this.tangents),this.uvs&&c(A.UVKind,this.uvs),this.uvs2&&c(A.UV2Kind,this.uvs2),this.uvs3&&c(A.UV3Kind,this.uvs3),this.uvs4&&c(A.UV4Kind,this.uvs4),this.uvs5&&c(A.UV5Kind,this.uvs5),this.uvs6&&c(A.UV6Kind,this.uvs6),this.colors&&c(A.ColorKind,this.colors),this.matricesIndices&&c(A.MatricesIndicesKind,this.matricesIndices),this.matricesWeights&&c(A.MatricesWeightsKind,this.matricesWeights),this.matricesIndicesExtra&&c(A.MatricesIndicesExtraKind,this.matricesIndicesExtra),this.matricesWeightsExtra&&c(A.MatricesWeightsExtraKind,this.matricesWeightsExtra)}clone(){const r=this.serialize();return a.Parse(r)}serialize(){const r={};if(this.positions&&(r.positions=Array.from(this.positions)),this.normals&&(r.normals=Array.from(this.normals)),this.tangents&&(r.tangents=Array.from(this.tangents)),this.uvs&&(r.uvs=Array.from(this.uvs)),this.uvs2&&(r.uvs2=Array.from(this.uvs2)),this.uvs3&&(r.uvs3=Array.from(this.uvs3)),this.uvs4&&(r.uvs4=Array.from(this.uvs4)),this.uvs5&&(r.uvs5=Array.from(this.uvs5)),this.uvs6&&(r.uvs6=Array.from(this.uvs6)),this.colors&&(r.colors=Array.from(this.colors),r.hasVertexAlpha=this.hasVertexAlpha),this.matricesIndices&&(r.matricesIndices=Array.from(this.matricesIndices),r.matricesIndicesExpanded=!0),this.matricesWeights&&(r.matricesWeights=Array.from(this.matricesWeights)),this.matricesIndicesExtra&&(r.matricesIndicesExtra=Array.from(this.matricesIndicesExtra),r.matricesIndicesExtraExpanded=!0),this.matricesWeightsExtra&&(r.matricesWeightsExtra=Array.from(this.matricesWeightsExtra)),r.indices=this.indices?Array.from(this.indices):[],this.materialInfos){r.materialInfos=[];for(const o of this.materialInfos){const c={indexStart:o.indexStart,indexCount:o.indexCount,materialIndex:o.materialIndex,verticesStart:o.verticesStart,verticesCount:o.verticesCount};r.materialInfos.push(c)}}return r}static ExtractFromMesh(r,o,c){return a._ExtractFrom(r,o,c)}static ExtractFromGeometry(r,o,c){return a._ExtractFrom(r,o,c)}static _ExtractFrom(r,o,c){const f=new a;if(r.isVerticesDataPresent(A.PositionKind)&&(f.positions=r.getVerticesData(A.PositionKind,o,c)),r.isVerticesDataPresent(A.NormalKind)&&(f.normals=r.getVerticesData(A.NormalKind,o,c)),r.isVerticesDataPresent(A.TangentKind)&&(f.tangents=r.getVerticesData(A.TangentKind,o,c)),r.isVerticesDataPresent(A.UVKind)&&(f.uvs=r.getVerticesData(A.UVKind,o,c)),r.isVerticesDataPresent(A.UV2Kind)&&(f.uvs2=r.getVerticesData(A.UV2Kind,o,c)),r.isVerticesDataPresent(A.UV3Kind)&&(f.uvs3=r.getVerticesData(A.UV3Kind,o,c)),r.isVerticesDataPresent(A.UV4Kind)&&(f.uvs4=r.getVerticesData(A.UV4Kind,o,c)),r.isVerticesDataPresent(A.UV5Kind)&&(f.uvs5=r.getVerticesData(A.UV5Kind,o,c)),r.isVerticesDataPresent(A.UV6Kind)&&(f.uvs6=r.getVerticesData(A.UV6Kind,o,c)),r.isVerticesDataPresent(A.ColorKind)){const u=r.geometry||r,d=u.getVertexBuffer(A.ColorKind),_=u.getVerticesData(A.ColorKind,o,c);if(d.getSize()===3){const g=new Float32Array(_.length*4/3);for(let E=0,m=0;E<_.length;E+=3,m+=4)g[m]=_[E],g[m+1]=_[E+1],g[m+2]=_[E+2],g[m+3]=1;f.colors=g}else if(d.getSize()===4)f.colors=_;else throw new Error(`Unexpected number of color components: ${d.getSize()}`)}return r.isVerticesDataPresent(A.MatricesIndicesKind)&&(f.matricesIndices=r.getVerticesData(A.MatricesIndicesKind,o,c)),r.isVerticesDataPresent(A.MatricesWeightsKind)&&(f.matricesWeights=r.getVerticesData(A.MatricesWeightsKind,o,c)),r.isVerticesDataPresent(A.MatricesIndicesExtraKind)&&(f.matricesIndicesExtra=r.getVerticesData(A.MatricesIndicesExtraKind,o,c)),r.isVerticesDataPresent(A.MatricesWeightsExtraKind)&&(f.matricesWeightsExtra=r.getVerticesData(A.MatricesWeightsExtraKind,o,c)),f.indices=r.getIndices(o,c),f}static CreateRibbon(r){throw Ee("ribbonBuilder")}static CreateBox(r){throw Ee("boxBuilder")}static CreateTiledBox(r){throw Ee("tiledBoxBuilder")}static CreateTiledPlane(r){throw Ee("tiledPlaneBuilder")}static CreateSphere(r){throw Ee("sphereBuilder")}static CreateCylinder(r){throw Ee("cylinderBuilder")}static CreateTorus(r){throw Ee("torusBuilder")}static CreateLineSystem(r){throw Ee("linesBuilder")}static CreateDashedLines(r){throw Ee("linesBuilder")}static CreateGround(r){throw Ee("groundBuilder")}static CreateTiledGround(r){throw Ee("groundBuilder")}static CreateGroundFromHeightMap(r){throw Ee("groundBuilder")}static CreatePlane(r){throw Ee("planeBuilder")}static CreateDisc(r){throw Ee("discBuilder")}static CreatePolygon(r,o,c,f,u,d,_){throw Ee("polygonBuilder")}static CreateIcoSphere(r){throw Ee("icoSphereBuilder")}static CreatePolyhedron(r){throw Ee("polyhedronBuilder")}static CreateCapsule(r={orientation:G.Up(),subdivisions:2,tessellation:16,height:1,radius:.25,capSubdivisions:6}){throw Ee("capsuleBuilder")}static CreateTorusKnot(r){throw Ee("torusKnotBuilder")}static ComputeNormals(r,o,c,f){let u,d,_,g,E,m,S,C,p,M,R,b,D,L,H,B,F,j,ce,Ce,Le=!1,Pe=!1,De=!1,Ne=!1,be=1,ne=0,U=null;f&&(Le=!!f.facetNormals,Pe=!!f.facetPositions,De=!!f.facetPartitioning,be=f.useRightHandedSystem===!0?-1:1,ne=f.ratio||0,Ne=!!f.depthSort,U=f.distanceTo,Ne&&U===void 0&&(U=G.Zero()));let x=0,P=0,q=0,ie=0;for(De&&f&&f.bbSize&&(x=f.subDiv.X*ne/f.bbSize.x,P=f.subDiv.Y*ne/f.bbSize.y,q=f.subDiv.Z*ne/f.bbSize.z,ie=f.subDiv.max*f.subDiv.max,f.facetPartitioning.length=0),u=0;u<r.length;u++)c[u]=0;const ae=o.length/3|0;for(u=0;u<ae;u++){if(b=o[u*3]*3,D=b+1,L=b+2,H=o[u*3+1]*3,B=H+1,F=H+2,j=o[u*3+2]*3,ce=j+1,Ce=j+2,d=r[b]-r[H],_=r[D]-r[B],g=r[L]-r[F],E=r[j]-r[H],m=r[ce]-r[B],S=r[Ce]-r[F],C=be*(_*S-g*m),p=be*(g*E-d*S),M=be*(d*m-_*E),R=Math.sqrt(C*C+p*p+M*M),R=R===0?1:R,C/=R,p/=R,M/=R,Le&&f&&(f.facetNormals[u].x=C,f.facetNormals[u].y=p,f.facetNormals[u].z=M),Pe&&f&&(f.facetPositions[u].x=(r[b]+r[H]+r[j])/3,f.facetPositions[u].y=(r[D]+r[B]+r[ce])/3,f.facetPositions[u].z=(r[L]+r[F]+r[Ce])/3),De&&f){const _e=Math.floor((f.facetPositions[u].x-f.bInfo.minimum.x*ne)*x),Be=Math.floor((f.facetPositions[u].y-f.bInfo.minimum.y*ne)*P),Fe=Math.floor((f.facetPositions[u].z-f.bInfo.minimum.z*ne)*q),rt=Math.floor((r[b]-f.bInfo.minimum.x*ne)*x),at=Math.floor((r[D]-f.bInfo.minimum.y*ne)*P),ot=Math.floor((r[L]-f.bInfo.minimum.z*ne)*q),lt=Math.floor((r[H]-f.bInfo.minimum.x*ne)*x),ct=Math.floor((r[B]-f.bInfo.minimum.y*ne)*P),ft=Math.floor((r[F]-f.bInfo.minimum.z*ne)*q),ut=Math.floor((r[j]-f.bInfo.minimum.x*ne)*x),Se=Math.floor((r[ce]-f.bInfo.minimum.y*ne)*P),y=Math.floor((r[Ce]-f.bInfo.minimum.z*ne)*q),ee=rt+f.subDiv.max*at+ie*ot,xe=lt+f.subDiv.max*ct+ie*ft,Ue=ut+f.subDiv.max*Se+ie*y,ke=_e+f.subDiv.max*Be+ie*Fe;f.facetPartitioning[ke]=f.facetPartitioning[ke]?f.facetPartitioning[ke]:[],f.facetPartitioning[ee]=f.facetPartitioning[ee]?f.facetPartitioning[ee]:[],f.facetPartitioning[xe]=f.facetPartitioning[xe]?f.facetPartitioning[xe]:[],f.facetPartitioning[Ue]=f.facetPartitioning[Ue]?f.facetPartitioning[Ue]:[],f.facetPartitioning[ee].push(u),xe!=ee&&f.facetPartitioning[xe].push(u),Ue==xe||Ue==ee||f.facetPartitioning[Ue].push(u),ke==ee||ke==xe||ke==Ue||f.facetPartitioning[ke].push(u)}if(Ne&&f&&f.facetPositions){const _e=f.depthSortedFacets[u];_e.ind=u*3,_e.sqDistance=G.DistanceSquared(f.facetPositions[u],U)}c[b]+=C,c[D]+=p,c[L]+=M,c[H]+=C,c[B]+=p,c[F]+=M,c[j]+=C,c[ce]+=p,c[Ce]+=M}for(u=0;u<c.length/3;u++)C=c[u*3],p=c[u*3+1],M=c[u*3+2],R=Math.sqrt(C*C+p*p+M*M),R=R===0?1:R,C/=R,p/=R,M/=R,c[u*3]=C,c[u*3+1]=p,c[u*3+2]=M}static _ComputeSides(r,o,c,f,u,d,_){const g=c.length,E=f.length;let m,S;switch(r=r||a.DEFAULTSIDE,r){case a.FRONTSIDE:break;case a.BACKSIDE:for(m=0;m<g;m+=3){const C=c[m];c[m]=c[m+2],c[m+2]=C}for(S=0;S<E;S++)f[S]=-f[S];break;case a.DOUBLESIDE:{const C=o.length,p=C/3;for(let b=0;b<C;b++)o[C+b]=o[b];for(m=0;m<g;m+=3)c[m+g]=c[m+2]+p,c[m+1+g]=c[m+1]+p,c[m+2+g]=c[m]+p;for(S=0;S<E;S++)f[E+S]=-f[S];const M=u.length;let R;for(R=0;R<M;R++)u[R+M]=u[R];for(d=d||new Bi(0,0,1,1),_=_||new Bi(0,0,1,1),R=0,m=0;m<M/2;m++)u[R]=d.x+(d.z-d.x)*u[R],u[R+1]=d.y+(d.w-d.y)*u[R+1],u[R+M]=_.x+(_.z-_.x)*u[R+M],u[R+M+1]=_.y+(_.w-_.y)*u[R+M+1],R+=2;break}}}static Parse(r){const o=new a,c=r.positions;c&&o.set(c,A.PositionKind);const f=r.normals;f&&o.set(f,A.NormalKind);const u=r.tangents;u&&o.set(u,A.TangentKind);const d=r.uvs;d&&o.set(d,A.UVKind);const _=r.uvs2;_&&o.set(_,A.UV2Kind);const g=r.uvs3;g&&o.set(g,A.UV3Kind);const E=r.uvs4;E&&o.set(E,A.UV4Kind);const m=r.uvs5;m&&o.set(m,A.UV5Kind);const S=r.uvs6;S&&o.set(S,A.UV6Kind);const C=r.colors;C&&(o.set(Oe.CheckColors4(C,c.length/3),A.ColorKind),r.hasVertexAlpha!==void 0&&(o.hasVertexAlpha=r.hasVertexAlpha));const p=r.matricesIndices;p&&o.set(p,A.MatricesIndicesKind);const M=r.matricesWeights;M&&o.set(M,A.MatricesWeightsKind);const R=r.indices;R&&(o.indices=R);const b=r.materialInfos;if(b){o.materialInfos=[];for(const D of b){const L=new Es;L.indexCount=D.indexCount,L.indexStart=D.indexStart,L.verticesCount=D.verticesCount,L.verticesStart=D.verticesStart,L.materialIndex=D.materialIndex,o.materialInfos.push(L)}}return o}static ImportVertexData(r,o){const c=a.Parse(r);o.setAllVerticesData(c,r.updatable)}},(()=>{const l=typeof Symbol=="function"&&Symbol.metadata?Object.create(null):void 0;t=[Ui.filter((...r)=>!Array.isArray(r[0]))],i=[Ui.filter((...r)=>!Array.isArray(r[0]))],s=[Ui.filter((...r)=>!Array.isArray(r[0]))],n=[Ui.filter((...r)=>!Array.isArray(r[0]))],O(a,null,t,{kind:"method",name:"_TransformVector3Coordinates",static:!0,private:!1,access:{has:r=>"_TransformVector3Coordinates"in r,get:r=>r._TransformVector3Coordinates},metadata:l},null,e),O(a,null,i,{kind:"method",name:"_TransformVector3Normals",static:!0,private:!1,access:{has:r=>"_TransformVector3Normals"in r,get:r=>r._TransformVector3Normals},metadata:l},null,e),O(a,null,s,{kind:"method",name:"_TransformVector4Normals",static:!0,private:!1,access:{has:r=>"_TransformVector4Normals"in r,get:r=>r._TransformVector4Normals},metadata:l},null,e),O(a,null,n,{kind:"method",name:"_FlipFaces",static:!0,private:!1,access:{has:r=>"_FlipFaces"in r,get:r=>r._FlipFaces},metadata:l},null,e),l&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:l})})(),a.FRONTSIDE=(v(a,e),0),a.BACKSIDE=1,a.DOUBLESIDE=2,a.DEFAULTSIDE=0,a._UniqueIdGenerator=0,a})();class ze{get boundingBias(){return this._boundingBias}set boundingBias(e){this._boundingBias?this._boundingBias.copyFrom(e):this._boundingBias=e.clone(),this._updateBoundingInfo(!0,null)}static CreateGeometryForMesh(e){const t=new ze(ze.RandomId(),e.getScene());return t.applyToMesh(e),t}get meshes(){return this._meshes}constructor(e,t,i,s=!1,n=null,l=null){this.delayLoadState=0,this._totalVertices=0,this._isDisposed=!1,this._extend={minimum:new G(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),maximum:new G(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE)},this._indexBufferIsUpdatable=!1,this._positionsCache=[],this._parentContainer=null,this.useBoundingInfoFromGeometry=!1,this._scene=t||bt.LastCreatedScene,this._scene&&(this.id=e,this.uniqueId=this._scene.getUniqueId(),this._engine=this._scene.getEngine(),this._meshes=[],this._vertexBuffers={},this._indices=[],this._updatable=s,l!==null&&(this._totalVertices=l),i?this.setAllVerticesData(i,s):l===null&&(this._totalVertices=0),this._engine.getCaps().vertexArrayObject&&(this._vertexArrayObjects={}),n&&(this.applyToMesh(n),n.computeWorldMatrix(!0)))}get extend(){return this._extend}getScene(){return this._scene}getEngine(){return this._engine}isReady(){return this.delayLoadState===1||this.delayLoadState===0}get doNotSerialize(){for(let e=0;e<this._meshes.length;e++)if(!this._meshes[e].doNotSerialize)return!1;return!0}_rebuild(){this._vertexArrayObjects&&(this._vertexArrayObjects={}),this._meshes.length!==0&&this._indices&&(this._indexBuffer=this._engine.createIndexBuffer(this._indices,this._updatable,"Geometry_"+this.id+"_IndexBuffer"));const e=new Set;for(const t in this._vertexBuffers)e.add(this._vertexBuffers[t].getWrapperBuffer());e.forEach(t=>{t._rebuild()})}setAllVerticesData(e,t){e.applyToGeometry(this,t),this._notifyUpdate()}setVerticesData(e,t,i=!1,s){i&&Array.isArray(t)&&(t=new Float32Array(t));const n=new A(this._engine,t,e,{updatable:i,postponeInternalCreation:this._meshes.length===0,stride:s,label:"Geometry_"+this.id+"_"+e});this.setVerticesBuffer(n)}removeVerticesData(e){this._vertexBuffers[e]&&(this._vertexBuffers[e].dispose(),delete this._vertexBuffers[e],this._invalidateVertexBuffers()),this._vertexArrayObjects&&this._disposeVertexArrayObjects()}setVerticesBuffer(e,t=null,i=!0){const s=e.getKind();this._vertexBuffers[s]&&i&&this._vertexBuffers[s].dispose(),e._buffer&&e._ownsBuffer&&e._buffer._increaseReferences(),this._vertexBuffers[s]=e;const n=this._meshes,l=n.length;if(s===A.PositionKind){this._totalVertices=t??e._maxVerticesCount,this._updateExtend(this.useBoundingInfoFromGeometry&&this._boundingInfo?null:e.getFloatData(this._totalVertices)),this._resetPointsArrayCache();const r=this._extend&&this._extend.minimum||new G(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE),o=this._extend&&this._extend.maximum||new G(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE);for(let c=0;c<l;c++){const f=n[c];f.buildBoundingInfo(r,o),f._createGlobalSubMesh(f.isUnIndexed),f.computeWorldMatrix(!0),f.synchronizeInstances()}}this._invalidateVertexBuffers(),this._notifyUpdate(s)}updateVerticesDataDirectly(e,t,i,s=!1){const n=this.getVertexBuffer(e);if(!n)return;const l=n._alignedBuffer;n.updateDirectly(t,i,s),n._alignedBuffer!==l&&this._invalidateVertexBuffers(),this._notifyUpdate(e)}updateVerticesData(e,t,i=!1){const s=this.getVertexBuffer(e);if(!s)return;const n=s._alignedBuffer;s.update(t),s._alignedBuffer!==n&&this._invalidateVertexBuffers(),e===A.PositionKind&&this._updateBoundingInfo(i,t),this._notifyUpdate(e)}_updateBoundingInfo(e,t){if(e&&this._updateExtend(t),this._resetPointsArrayCache(),e){const i=this._meshes;for(const s of i){s.hasBoundingInfo?s.getBoundingInfo().reConstruct(this._extend.minimum,this._extend.maximum):s.buildBoundingInfo(this._extend.minimum,this._extend.maximum);const n=s.subMeshes;for(const l of n)l.refreshBoundingInfo()}}}_bind(e,t,i,s){if(!e)return;t===void 0&&(t=this._indexBuffer);const n=this.getVertexBuffers();if(!n)return;if(t!=this._indexBuffer||!this._vertexArrayObjects&&!s){this._engine.bindBuffers(n,t,e,i);return}const l=s||this._vertexArrayObjects,r=this._engine;l[e.key]||(l[e.key]=r.recordVertexArrayObject(n,t,e,i)),r.bindVertexArrayObject(l[e.key],t)}getTotalVertices(){return this.isReady()?this._totalVertices:0}getVerticesData(e,t,i){const s=this.getVertexBuffer(e);return s?s.getFloatData(this._totalVertices,i||t&&this._meshes.length!==1):null}copyVerticesData(e,t){const i=this.getVertexBuffer(e);if(!i)return;t[e]||(t[e]=new Float32Array(this._totalVertices*i.getSize()));const s=i.getData();s&&Gu(s,i.getSize(),i.type,i.byteOffset,i.byteStride,i.normalized,this._totalVertices,t[e])}isVertexBufferUpdatable(e){const t=this._vertexBuffers[e];return t?t.isUpdatable():!1}getVertexBuffer(e){return this.isReady()?this._vertexBuffers[e]:null}getVertexBuffers(){return this.isReady()?this._vertexBuffers:null}isVerticesDataPresent(e){return this._vertexBuffers?this._vertexBuffers[e]!==void 0:this._delayInfo?this._delayInfo.indexOf(e)!==-1:!1}getVerticesDataKinds(){const e=[];let t;if(!this._vertexBuffers&&this._delayInfo)for(t in this._delayInfo)e.push(t);else for(t in this._vertexBuffers)e.push(t);return e}updateIndices(e,t,i=!1){if(this._indexBuffer)if(!this._indexBufferIsUpdatable)this.setIndices(e,null,!0);else{const s=e.length!==this._indices.length;if(i||(this._indices=e.slice()),this._engine.updateDynamicIndexBuffer(this._indexBuffer,e,t),s)for(const n of this._meshes)n._createGlobalSubMesh(!0)}}setIndexBuffer(e,t,i,s=null){this._indices=[],this._indexBufferIsUpdatable=!1,this._indexBuffer=e,this._totalVertices=t,this._totalIndices=i,s===null?e.is32Bits=t>65535:e.is32Bits=s;for(const n of this._meshes)n._createGlobalSubMesh(!0),n.synchronizeInstances();this._notifyUpdate()}setIndices(e,t=null,i=!1,s=!1){this._indexBuffer&&this._engine._releaseBuffer(this._indexBuffer),this._indices=e,this._indexBufferIsUpdatable=i,this._meshes.length!==0&&this._indices&&(this._indexBuffer=this._engine.createIndexBuffer(this._indices,i,"Geometry_"+this.id+"_IndexBuffer")),t!=null&&(this._totalVertices=t);for(const n of this._meshes)n._createGlobalSubMesh(!s),n.synchronizeInstances();this._notifyUpdate()}getTotalIndices(){return this.isReady()?this._totalIndices!==void 0?this._totalIndices:this._indices.length:0}getIndices(e,t){if(!this.isReady())return null;const i=this._indices;return!t&&(!e||this._meshes.length===1)?i:i.slice()}getIndexBuffer(){return this.isReady()?this._indexBuffer:null}_releaseVertexArrayObject(e=null){!e||!this._vertexArrayObjects||this._vertexArrayObjects[e.key]&&(this._engine.releaseVertexArrayObject(this._vertexArrayObjects[e.key]),delete this._vertexArrayObjects[e.key])}releaseForMesh(e,t){const i=this._meshes,s=i.indexOf(e);s!==-1&&(i.splice(s,1),this._vertexArrayObjects&&e._invalidateInstanceVertexArrayObject(),e._geometry=null,i.length===0&&t&&this.dispose())}applyToMesh(e){if(e._geometry===this)return;const t=e._geometry;t&&t.releaseForMesh(e),this._vertexArrayObjects&&e._invalidateInstanceVertexArrayObject();const i=this._meshes;e._geometry=this,e._internalAbstractMeshDataInfo._positions=null,this._scene.pushGeometry(this),i.push(e),this.isReady()?this._applyToMesh(e):this._boundingInfo&&e.setBoundingInfo(this._boundingInfo)}_updateExtend(e=null){if(this.useBoundingInfoFromGeometry&&this._boundingInfo)this._extend={minimum:this._boundingInfo.minimum.clone(),maximum:this._boundingInfo.maximum.clone()};else{if(!e&&(e=this.getVerticesData(A.PositionKind),!e))return;this._extend=hl(e,0,this._totalVertices,this.boundingBias,3)}}_applyToMesh(e){for(const t in this._vertexBuffers){const i=this._vertexBuffers[t];i._buffer.getBuffer()||i.create(),t===A.PositionKind&&(this._extend||this._updateExtend(),e.buildBoundingInfo(this._extend.minimum,this._extend.maximum),e._createGlobalSubMesh(e.isUnIndexed),e._updateBoundingInfo())}!this._indexBuffer&&this._indices&&this._indices.length>0&&(this._indexBuffer=this._engine.createIndexBuffer(this._indices,this._updatable,"Geometry_"+this.id+"_IndexBuffer")),e._syncGeometryWithMorphTargetManager(),e.synchronizeInstances()}_invalidateVertexBuffers(){if(this._engine.isWebGPU){for(const e of this._meshes)if(e.subMeshes)for(const t of e.subMeshes)t._invalidateVertexBuffers()}}_notifyUpdate(e){this.onGeometryUpdated&&this.onGeometryUpdated(this,e),this._vertexArrayObjects&&this._disposeVertexArrayObjects();for(const t of this._meshes)t._markSubMeshesAsAttributesDirty()}load(e,t){if(this.delayLoadState!==2){if(this.isReady()){t&&t();return}this.delayLoadState=2,this._queueLoad(e,t)}}_queueLoad(e,t){this.delayLoadingFile&&(e.addPendingData(this),(async()=>{try{const i=await e._loadDelayedFileAsync(this.delayLoadingFile,!1,!0);if(!this._delayLoadingFunction){e.removePendingData(this);return}this._delayLoadingFunction(JSON.parse(i),this),this.delayLoadState=1,this._delayInfo=[],e.removePendingData(this);const s=this._meshes,n=s.length;for(let l=0;l<n;l++)this._applyToMesh(s[l]);t&&t()}catch(i){e.removePendingData(this),e.isDisposed||se.Error(`Unable to delay load geometry "${this.id}" from "${this.delayLoadingFile}": ${i}`)}})())}toLeftHanded(){const e=this.getIndices(!1);if(e!=null&&e.length>0){for(let s=0;s<e.length;s+=3){const n=e[s+0];e[s+0]=e[s+2],e[s+2]=n}this.setIndices(e)}const t=this.getVerticesData(A.PositionKind,!1);if(t!=null&&t.length>0){for(let s=0;s<t.length;s+=3)t[s+2]=-t[s+2];this.setVerticesData(A.PositionKind,t,!1)}const i=this.getVerticesData(A.NormalKind,!1);if(i!=null&&i.length>0){for(let s=0;s<i.length;s+=3)i[s+2]=-i[s+2];this.setVerticesData(A.NormalKind,i,!1)}}_resetPointsArrayCache(){this._positions=null}_generatePointsArray(){if(this._positions)return!0;const e=this.getVerticesData(A.PositionKind);if(!e||e.length===0)return!1;for(let t=this._positionsCache.length*3,i=this._positionsCache.length;t<e.length;t+=3,++i)this._positionsCache[i]=G.FromArray(e,t);for(let t=0,i=0;t<e.length;t+=3,++i)this._positionsCache[i].set(e[0+t],e[1+t],e[2+t]);return this._positionsCache.length=e.length/3,this._positions=this._positionsCache,!0}isDisposed(){return this._isDisposed}_disposeVertexArrayObjects(){if(this._vertexArrayObjects){for(const i in this._vertexArrayObjects)this._engine.releaseVertexArrayObject(this._vertexArrayObjects[i]);this._vertexArrayObjects={};const e=this._meshes,t=e.length;for(let i=0;i<t;i++)e[i]._invalidateInstanceVertexArrayObject()}}dispose(){const e=this._meshes,t=e.length;let i;for(i=0;i<t;i++)this.releaseForMesh(e[i]);this._meshes.length=0,this._disposeVertexArrayObjects();for(const s in this._vertexBuffers)this._vertexBuffers[s].dispose();if(this._vertexBuffers={},this._totalVertices=0,this._indexBuffer&&this._engine._releaseBuffer(this._indexBuffer),this._indexBuffer=null,this._indices=[],this.delayLoadState=0,this.delayLoadingFile=null,this._delayLoadingFunction=null,this._delayInfo=[],this._boundingInfo=null,this._scene.removeGeometry(this),this._parentContainer){const s=this._parentContainer.geometries.indexOf(this);s>-1&&this._parentContainer.geometries.splice(s,1),this._parentContainer=null}this._isDisposed=!0}copy(e){const t=new ze(e,this._scene),i=this.getIndices(void 0,!0);i&&t.setIndices(i);let s=!1,n;for(n in this._vertexBuffers){const l=this.getVertexBuffer(n),r=l.getData();if(!r)continue;const o=l.isUpdatable(),c=l.getSize(),{type:f,byteOffset:u,byteStride:d,normalized:_}=l;s=s||o;let g=this._totalVertices;if(l.getIsInstanced()){let S;r instanceof Array?S=r.length*4:S=r.byteLength,g=S/d}const E=Hu(r,c,f,u,d,g,!0),m=new A(this._engine,E,n,{updatable:o,useBytes:!1,stride:c,size:c,offset:0,type:f,normalized:_,takeBufferOwnership:!0,instanced:l.getIsInstanced()});t.setVerticesBuffer(m,g)}t._updatable=s,t.delayLoadState=this.delayLoadState,t.delayLoadingFile=this.delayLoadingFile,t._delayLoadingFunction=this._delayLoadingFunction;for(n in this._delayInfo)t._delayInfo=t._delayInfo||[],t._delayInfo.push(n);return t._boundingInfo=new Ft(this._extend.minimum,this._extend.maximum),t}serialize(){const e={};return e.id=this.id,e.uniqueId=this.uniqueId,e.updatable=this._updatable,Re&&Re.HasTags(this)&&(e.tags=Re.GetTags(this)),e}_toNumberArray(e){return Array.isArray(e)?e:Array.prototype.slice.call(e)}clearCachedData(){this._totalIndices=this._indices.length,this._indices=[],this._resetPointsArrayCache();for(const e in this._vertexBuffers)Object.prototype.hasOwnProperty.call(this._vertexBuffers,e)&&(this._vertexBuffers[e]._buffer._data=null)}serializeVerticeData(){const e=this.serialize();return this.isVerticesDataPresent(A.PositionKind)&&(e.positions=this._toNumberArray(this.getVerticesData(A.PositionKind)),this.isVertexBufferUpdatable(A.PositionKind)&&(e.positionsUpdatable=!0)),this.isVerticesDataPresent(A.NormalKind)&&(e.normals=this._toNumberArray(this.getVerticesData(A.NormalKind)),this.isVertexBufferUpdatable(A.NormalKind)&&(e.normalsUpdatable=!0)),this.isVerticesDataPresent(A.TangentKind)&&(e.tangents=this._toNumberArray(this.getVerticesData(A.TangentKind)),this.isVertexBufferUpdatable(A.TangentKind)&&(e.tangentsUpdatable=!0)),this.isVerticesDataPresent(A.UVKind)&&(e.uvs=this._toNumberArray(this.getVerticesData(A.UVKind)),this.isVertexBufferUpdatable(A.UVKind)&&(e.uvsUpdatable=!0)),this.isVerticesDataPresent(A.UV2Kind)&&(e.uvs2=this._toNumberArray(this.getVerticesData(A.UV2Kind)),this.isVertexBufferUpdatable(A.UV2Kind)&&(e.uvs2Updatable=!0)),this.isVerticesDataPresent(A.UV3Kind)&&(e.uvs3=this._toNumberArray(this.getVerticesData(A.UV3Kind)),this.isVertexBufferUpdatable(A.UV3Kind)&&(e.uvs3Updatable=!0)),this.isVerticesDataPresent(A.UV4Kind)&&(e.uvs4=this._toNumberArray(this.getVerticesData(A.UV4Kind)),this.isVertexBufferUpdatable(A.UV4Kind)&&(e.uvs4Updatable=!0)),this.isVerticesDataPresent(A.UV5Kind)&&(e.uvs5=this._toNumberArray(this.getVerticesData(A.UV5Kind)),this.isVertexBufferUpdatable(A.UV5Kind)&&(e.uvs5Updatable=!0)),this.isVerticesDataPresent(A.UV6Kind)&&(e.uvs6=this._toNumberArray(this.getVerticesData(A.UV6Kind)),this.isVertexBufferUpdatable(A.UV6Kind)&&(e.uvs6Updatable=!0)),this.isVerticesDataPresent(A.ColorKind)&&(e.colors=this._toNumberArray(this.getVerticesData(A.ColorKind)),this.isVertexBufferUpdatable(A.ColorKind)&&(e.colorsUpdatable=!0)),this.isVerticesDataPresent(A.MatricesIndicesKind)&&(e.matricesIndices=this._toNumberArray(this.getVerticesData(A.MatricesIndicesKind)),e.matricesIndicesExpanded=!0,this.isVertexBufferUpdatable(A.MatricesIndicesKind)&&(e.matricesIndicesUpdatable=!0)),this.isVerticesDataPresent(A.MatricesWeightsKind)&&(e.matricesWeights=this._toNumberArray(this.getVerticesData(A.MatricesWeightsKind)),this.isVertexBufferUpdatable(A.MatricesWeightsKind)&&(e.matricesWeightsUpdatable=!0)),e.indices=this._toNumberArray(this.getIndices()),e}static ExtractFromMesh(e,t){const i=e._geometry;return i?i.copy(t):null}static RandomId(){return je.RandomId()}static _GetGeometryByLoadedUniqueId(e,t){for(let i=0;i<t.geometries.length;i++)if(t.geometries[i]._loadedUniqueId===e)return t.geometries[i];return null}static _ImportGeometry(e,t){const i=t.getScene(),s=e.geometryUniqueId,n=e.geometryId;if(s||n){const l=s?this._GetGeometryByLoadedUniqueId(s,i):i.getGeometryById(n);l&&l.applyToMesh(t)}else if(e instanceof ArrayBuffer){const l=t._binaryInfo;if(l.positionsAttrDesc&&l.positionsAttrDesc.count>0){const r=new Float32Array(e,l.positionsAttrDesc.offset,l.positionsAttrDesc.count);t.setVerticesData(A.PositionKind,r,!1)}if(l.normalsAttrDesc&&l.normalsAttrDesc.count>0){const r=new Float32Array(e,l.normalsAttrDesc.offset,l.normalsAttrDesc.count);t.setVerticesData(A.NormalKind,r,!1)}if(l.tangetsAttrDesc&&l.tangetsAttrDesc.count>0){const r=new Float32Array(e,l.tangetsAttrDesc.offset,l.tangetsAttrDesc.count);t.setVerticesData(A.TangentKind,r,!1)}if(l.uvsAttrDesc&&l.uvsAttrDesc.count>0){const r=new Float32Array(e,l.uvsAttrDesc.offset,l.uvsAttrDesc.count);t.setVerticesData(A.UVKind,r,!1)}if(l.uvs2AttrDesc&&l.uvs2AttrDesc.count>0){const r=new Float32Array(e,l.uvs2AttrDesc.offset,l.uvs2AttrDesc.count);t.setVerticesData(A.UV2Kind,r,!1)}if(l.uvs3AttrDesc&&l.uvs3AttrDesc.count>0){const r=new Float32Array(e,l.uvs3AttrDesc.offset,l.uvs3AttrDesc.count);t.setVerticesData(A.UV3Kind,r,!1)}if(l.uvs4AttrDesc&&l.uvs4AttrDesc.count>0){const r=new Float32Array(e,l.uvs4AttrDesc.offset,l.uvs4AttrDesc.count);t.setVerticesData(A.UV4Kind,r,!1)}if(l.uvs5AttrDesc&&l.uvs5AttrDesc.count>0){const r=new Float32Array(e,l.uvs5AttrDesc.offset,l.uvs5AttrDesc.count);t.setVerticesData(A.UV5Kind,r,!1)}if(l.uvs6AttrDesc&&l.uvs6AttrDesc.count>0){const r=new Float32Array(e,l.uvs6AttrDesc.offset,l.uvs6AttrDesc.count);t.setVerticesData(A.UV6Kind,r,!1)}if(l.colorsAttrDesc&&l.colorsAttrDesc.count>0){const r=new Float32Array(e,l.colorsAttrDesc.offset,l.colorsAttrDesc.count);t.setVerticesData(A.ColorKind,r,!1,l.colorsAttrDesc.stride)}if(l.matricesIndicesAttrDesc&&l.matricesIndicesAttrDesc.count>0){const r=new Int32Array(e,l.matricesIndicesAttrDesc.offset,l.matricesIndicesAttrDesc.count),o=[];for(let c=0;c<r.length;c++){const f=r[c];o.push(f&255),o.push((f&65280)>>8),o.push((f&16711680)>>16),o.push(f>>24&255)}t.setVerticesData(A.MatricesIndicesKind,o,!1)}if(l.matricesIndicesExtraAttrDesc&&l.matricesIndicesExtraAttrDesc.count>0){const r=new Int32Array(e,l.matricesIndicesExtraAttrDesc.offset,l.matricesIndicesExtraAttrDesc.count),o=[];for(let c=0;c<r.length;c++){const f=r[c];o.push(f&255),o.push((f&65280)>>8),o.push((f&16711680)>>16),o.push(f>>24&255)}t.setVerticesData(A.MatricesIndicesExtraKind,o,!1)}if(l.matricesWeightsAttrDesc&&l.matricesWeightsAttrDesc.count>0){const r=new Float32Array(e,l.matricesWeightsAttrDesc.offset,l.matricesWeightsAttrDesc.count);t.setVerticesData(A.MatricesWeightsKind,r,!1)}if(l.indicesAttrDesc&&l.indicesAttrDesc.count>0){const r=new Int32Array(e,l.indicesAttrDesc.offset,l.indicesAttrDesc.count);t.setIndices(r,null)}if(l.subMeshesAttrDesc&&l.subMeshesAttrDesc.count>0){const r=new Int32Array(e,l.subMeshesAttrDesc.offset,l.subMeshesAttrDesc.count*5);t.subMeshes=[];for(let o=0;o<l.subMeshesAttrDesc.count;o++){const c=r[o*5+0],f=r[o*5+1],u=r[o*5+2],d=r[o*5+3],_=r[o*5+4];Pt.AddToMesh(c,f,u,d,_,t)}}}else if(e.positions&&e.normals&&e.indices){if(t.setVerticesData(A.PositionKind,e.positions,e.positions._updatable||e.positionsUpdatable),t.setVerticesData(A.NormalKind,e.normals,e.normals._updatable||e.normalsUpdatable),e.tangents&&t.setVerticesData(A.TangentKind,e.tangents,e.tangents._updatable||e.tangentsUpdatable),e.uvs&&t.setVerticesData(A.UVKind,e.uvs,e.uvs._updatable||e.uvsUpdatable),e.uvs2&&t.setVerticesData(A.UV2Kind,e.uvs2,e.uvs2._updatable||e.uvs2Updatable),e.uvs3&&t.setVerticesData(A.UV3Kind,e.uvs3,e.uvs3._updatable||e.uvs3Updatable),e.uvs4&&t.setVerticesData(A.UV4Kind,e.uvs4,e.uvs4._updatable||e.uvs4Updatable),e.uvs5&&t.setVerticesData(A.UV5Kind,e.uvs5,e.uvs5._updatable||e.uvs5Updatable),e.uvs6&&t.setVerticesData(A.UV6Kind,e.uvs6,e.uvs6._updatable||e.uvs6Updatable),e.colors&&t.setVerticesData(A.ColorKind,Oe.CheckColors4(e.colors,e.positions.length/3),e.colors._updatable),e.matricesIndices)if(!e.matricesIndices._isExpanded&&!e.matricesIndicesExpanded){const l=[];for(let r=0;r<e.matricesIndices.length;r++){const o=e.matricesIndices[r];l.push(o&255),l.push((o&65280)>>8),l.push((o&16711680)>>16),l.push(o>>24&255)}t.setVerticesData(A.MatricesIndicesKind,l,e.matricesIndices._updatable||e.matricesIndicesUpdatable)}else delete e.matricesIndices._isExpanded,delete e.matricesIndicesExpanded,t.setVerticesData(A.MatricesIndicesKind,e.matricesIndices,e.matricesIndices._updatable||e.matricesIndicesUpdatable);if(e.matricesIndicesExtra)if(e.matricesIndicesExtraExpanded||e.matricesIndicesExtra._isExpanded)delete e.matricesIndices._isExpanded,delete e.matricesIndicesExtraExpanded,t.setVerticesData(A.MatricesIndicesExtraKind,e.matricesIndicesExtra,e.matricesIndicesExtra._updatable||e.matricesIndicesExtraUpdatable);else{const l=[];for(let r=0;r<e.matricesIndicesExtra.length;r++){const o=e.matricesIndicesExtra[r];l.push(o&255),l.push((o&65280)>>8),l.push((o&16711680)>>16),l.push(o>>24&255)}t.setVerticesData(A.MatricesIndicesExtraKind,l,e.matricesIndicesExtra._updatable||e.matricesIndicesExtraUpdatable)}e.matricesWeights&&(ze._CleanMatricesWeights(e,t),t.setVerticesData(A.MatricesWeightsKind,e.matricesWeights,e.matricesWeights._updatable)),e.matricesWeightsExtra&&t.setVerticesData(A.MatricesWeightsExtraKind,e.matricesWeightsExtra,e.matricesWeights._updatable),t.setIndices(e.indices,null)}if(e.subMeshes){t.subMeshes=[];for(let l=0;l<e.subMeshes.length;l++){const r=e.subMeshes[l];Pt.AddToMesh(r.materialIndex,r.verticesStart,r.verticesCount,r.indexStart,r.indexCount,t)}}t._shouldGenerateFlatShading&&(t.convertToFlatShadedMesh(),t._shouldGenerateFlatShading=!1),t.computeWorldMatrix(!0),i.onMeshImportedObservable.notifyObservers(t)}static _CleanMatricesWeights(e,t){if(!dl.CleanBoneMatrixWeights)return;let s;if(e.skeletonId>-1){const u=t.getScene().getLastSkeletonById(e.skeletonId);if(!u)return;s=u.bones.length}else return;const n=t.getVerticesData(A.MatricesIndicesKind),l=t.getVerticesData(A.MatricesIndicesExtraKind),r=e.matricesWeights,o=e.matricesWeightsExtra,c=e.numBoneInfluencer,f=r.length;for(let u=0;u<f;u+=4){let d=0,_=-1;for(let g=0;g<4;g++){const E=r[u+g];d+=E,E<.001&&_<0&&(_=g)}if(o)for(let g=0;g<4;g++){const E=o[u+g];d+=E,E<.001&&_<0&&(_=g+4)}if((_<0||_>c-1)&&(_=c-1),d>.001){const g=1/d;for(let E=0;E<4;E++)r[u+E]*=g;if(o)for(let E=0;E<4;E++)o[u+E]*=g}else _>=4?(o[u+_-4]=1-d,l[u+_-4]=s):(r[u+_]=1-d,n[u+_]=s)}t.setVerticesData(A.MatricesIndicesKind,n),e.matricesWeightsExtra&&t.setVerticesData(A.MatricesIndicesExtraKind,l)}static Parse(e,t,i){const s=new ze(e.id,t,void 0,e.updatable);return s._loadedUniqueId=e.uniqueId,Re&&Re.AddTagsTo(s,e.tags),e.delayLoadingFile?(s.delayLoadState=4,s.delayLoadingFile=i+e.delayLoadingFile,s._boundingInfo=new Ft(G.FromArray(e.boundingBoxMinimum),G.FromArray(e.boundingBoxMaximum)),s._delayInfo=[],e.hasUVs&&s._delayInfo.push(A.UVKind),e.hasUVs2&&s._delayInfo.push(A.UV2Kind),e.hasUVs3&&s._delayInfo.push(A.UV3Kind),e.hasUVs4&&s._delayInfo.push(A.UV4Kind),e.hasUVs5&&s._delayInfo.push(A.UV5Kind),e.hasUVs6&&s._delayInfo.push(A.UV6Kind),e.hasColors&&s._delayInfo.push(A.ColorKind),e.hasMatricesIndices&&s._delayInfo.push(A.MatricesIndicesKind),e.hasMatricesWeights&&s._delayInfo.push(A.MatricesWeightsKind),s._delayLoadingFunction=Xe.ImportVertexData):Xe.ImportVertexData(e,s),t.pushGeometry(s,!0),s}}class Jh{constructor(){this._checkCollisions=!1,this._collisionMask=-1,this._collisionGroup=-1,this._surroundingMeshes=null,this._collider=null,this._oldPositionForCollisions=new G(0,0,0),this._diffPositionForCollisions=new G(0,0,0),this._collisionResponse=!0}}var wl,Vl,kl;function $h(a,e,t){let i;switch(e){case A.PositionKind:i=s=>s.getPositions();break;case A.NormalKind:i=s=>s.getNormals();break;case A.TangentKind:i=s=>s.getTangents();break;case A.UVKind:i=s=>s.getUVs();break;case A.UV2Kind:i=s=>s.getUV2s();break;case A.ColorKind:i=s=>s.getColors();break;default:return}for(let s=0;s<a.length;s++){let n=a[s];for(let l=0;l<t.numTargets;l++){const r=t.getTarget(l),o=r.influence;if(o!==0){const c=i(r);c&&(n+=(c[s]-a[s])*o)}}a[s]=n}}function ed(a,e,t,i,s,n,l){const r=te.Vector3[0],o=te.Matrix[0],c=te.Matrix[1],f=e===A.NormalKind?G.TransformNormalFromFloatsToRef:G.TransformCoordinatesFromFloatsToRef;for(let u=0,d=0;u<a.length;u+=3,d+=4){o.reset();let _,g;for(_=0;_<4;_++)g=s[d+_],g>0&&($.FromFloat32ArrayToRefScaled(t,Math.floor(i[d+_]*16),g,c),o.addToSelf(c));if(n&&l)for(_=0;_<4;_++)g=l[d+_],g>0&&($.FromFloat32ArrayToRefScaled(t,Math.floor(n[d+_]*16),g,c),o.addToSelf(c));f(a[u],a[u+1],a[u+2],o,r),r.toArray(a,u)}}function Gl(a,e){return a-Math.floor(a/e)*e}function td(a,e){const t=a.y-a.x+1,i=e*a.w/t,s=i<1?0:1,n=t-s;let l=Gl(i-Math.floor(i),1)*n;return l=Gl(l+a.z,n),Math.floor(l)+a.x+s}function Hl(a,e,t){if(a instanceof Float32Array){$.FromArrayToRef(a,e,t);return}t.copyFromFloats(Ke(a[e]),Ke(a[e+1]),Ke(a[e+2]),Ke(a[e+3]),Ke(a[e+4]),Ke(a[e+5]),Ke(a[e+6]),Ke(a[e+7]),Ke(a[e+8]),Ke(a[e+9]),Ke(a[e+10]),Ke(a[e+11]),Ke(a[e+12]),Ke(a[e+13]),Ke(a[e+14]),Ke(a[e+15]))}function id(a,e,t,i,s,n,l,r,o){const c=t.texture,u=c?.getInternalTexture()?._bufferView;if(!(u instanceof Float32Array)&&!(u instanceof Uint16Array))return se.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.",1),!1;const d=c.getSize(),_=td(i,t.time);if(!isFinite(_)||_<0||_>=d.height)return se.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.",1),!1;const g=te.Vector3[0],E=te.Matrix[0],m=te.Matrix[1],S=_*d.width*4,C=e===A.NormalKind?G.TransformNormalFromFloatsToRef:G.TransformCoordinatesFromFloatsToRef;for(let p=0,M=0;p<a.length;p+=3,M+=4){E.reset();let R,b;for(R=0;R<4&&R<o;R++)b=n[M+R],b>0&&(Hl(u,S+Math.floor(s[M+R])*16,m),m.scaleAndAddToRef(b,E));if(l&&r)for(R=0;R<4&&R+4<o;R++)b=r[M+R],b>0&&(Hl(u,S+Math.floor(l[M+R])*16,m),m.scaleAndAddToRef(b,E));C(a[p],a[p+1],a[p+2],E,g),g.toArray(a,p)}return!0}class sd{constructor(){this.facetNb=0,this.partitioningSubdivisions=10,this.partitioningBBoxRatio=1.01,this.facetDataEnabled=!1,this.facetParameters={},this.bbSize=G.Zero(),this.subDiv={max:1,X:1,Y:1,Z:1},this.facetDepthSort=!1,this.facetDepthSortEnabled=!1}}class nd{constructor(){this._hasVertexAlpha=!1,this._useVertexColors=!0,this._numBoneInfluencers=4,this._applyFog=!0,this._receiveShadows=!1,this._facetData=new sd,this._visibility=1,this._skeleton=null,this._layerMask=268435455,this._computeBonesUsingShaders=!0,this._isActive=!1,this._onlyForInstances=!1,this._isActiveIntermediate=!1,this._onlyForInstancesIntermediate=!1,this._actAsRegularMesh=!1,this._currentLOD=new Map,this._collisionRetryCount=3,this._morphTargetManager=null,this._renderingGroupId=0,this._meshBlendingTag=0,this._bakedVertexAnimationManager=null,this._material=null,this._positions=null,this._pointerOverDisableMeshTesting=!1,this._meshCollisionData=new Jh,this._enableDistantPicking=!1,this._rawBoundingInfo=null,this._sideOrientationHint=!1,this._wasActiveLastFrame=!1,this._pipelinePendingFrameId=-2,this._pipelineDrawnFrameId=-1,this._pipelineWaitOwner=null}}let le=(()=>{var a;let e=Je,t=[],i;return a=class extends e{static get BILLBOARDMODE_NONE(){return Je.BILLBOARDMODE_NONE}static get BILLBOARDMODE_X(){return Je.BILLBOARDMODE_X}static get BILLBOARDMODE_Y(){return Je.BILLBOARDMODE_Y}static get BILLBOARDMODE_Z(){return Je.BILLBOARDMODE_Z}static get BILLBOARDMODE_ALL(){return Je.BILLBOARDMODE_ALL}static get BILLBOARDMODE_USE_POSITION(){return Je.BILLBOARDMODE_USE_POSITION}get facetNb(){return this._internalAbstractMeshDataInfo._facetData.facetNb}get partitioningSubdivisions(){return this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions}set partitioningSubdivisions(n){this._internalAbstractMeshDataInfo._facetData.partitioningSubdivisions=n}get partitioningBBoxRatio(){return this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio}set partitioningBBoxRatio(n){this._internalAbstractMeshDataInfo._facetData.partitioningBBoxRatio=n}get mustDepthSortFacets(){return this._internalAbstractMeshDataInfo._facetData.facetDepthSort}set mustDepthSortFacets(n){this._internalAbstractMeshDataInfo._facetData.facetDepthSort=n}get facetDepthSortFrom(){return this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom}set facetDepthSortFrom(n){this._internalAbstractMeshDataInfo._facetData.facetDepthSortFrom=n}get collisionRetryCount(){return this._internalAbstractMeshDataInfo._collisionRetryCount}set collisionRetryCount(n){this._internalAbstractMeshDataInfo._collisionRetryCount=n}get isFacetDataEnabled(){return this._internalAbstractMeshDataInfo._facetData.facetDataEnabled}get morphTargetManager(){return this._internalAbstractMeshDataInfo._morphTargetManager}set morphTargetManager(n){this._internalAbstractMeshDataInfo._morphTargetManager!==n&&(this._internalAbstractMeshDataInfo._morphTargetManager=n,this._syncGeometryWithMorphTargetManager())}get bakedVertexAnimationManager(){return this._internalAbstractMeshDataInfo._bakedVertexAnimationManager}set bakedVertexAnimationManager(n){this._internalAbstractMeshDataInfo._bakedVertexAnimationManager!==n&&(this._internalAbstractMeshDataInfo._bakedVertexAnimationManager=n,this._markSubMeshesAsAttributesDirty())}_syncGeometryWithMorphTargetManager(){}_updateNonUniformScalingState(n){return super._updateNonUniformScalingState(n)?(this._markSubMeshesAsMiscDirty(),!0):!1}get rawBoundingInfo(){return this._internalAbstractMeshDataInfo._rawBoundingInfo}set rawBoundingInfo(n){this._internalAbstractMeshDataInfo._rawBoundingInfo=n}set onCollide(n){this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver&&this.onCollideObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver),this._internalAbstractMeshDataInfo._meshCollisionData._onCollideObserver=this.onCollideObservable.add(n)}set onCollisionPositionChange(n){this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver&&this.onCollisionPositionChangeObservable.remove(this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver),this._internalAbstractMeshDataInfo._meshCollisionData._onCollisionPositionChangeObserver=this.onCollisionPositionChangeObservable.add(n)}get visibility(){return this._internalAbstractMeshDataInfo._visibility}set visibility(n){if(this._internalAbstractMeshDataInfo._visibility===n)return;const l=this._internalAbstractMeshDataInfo._visibility;this._internalAbstractMeshDataInfo._visibility=n,(l===1&&n!==1||l!==1&&n===1)&&this._markSubMeshesAsDirty(r=>{r.markAsMiscDirty(),r.markAsPrePassDirty()})}get pointerOverDisableMeshTesting(){return this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting}set pointerOverDisableMeshTesting(n){this._internalAbstractMeshDataInfo._pointerOverDisableMeshTesting=n}get renderingGroupId(){return this._internalAbstractMeshDataInfo._renderingGroupId}set renderingGroupId(n){this._internalAbstractMeshDataInfo._renderingGroupId=n}get meshBlendingTag(){return this._internalAbstractMeshDataInfo._meshBlendingTag}set meshBlendingTag(n){if(!Number.isInteger(n)||n<0||n>255||n!==0&&(n&63)===0)throw new RangeError("Mesh-blending tag must be 0 or contain a group ID between 1 and 63.");this._internalAbstractMeshDataInfo._meshBlendingTag=n}get material(){return this._internalAbstractMeshDataInfo._material}set material(n){this._setMaterial(n)}_setMaterial(n){this._internalAbstractMeshDataInfo._material!==n&&(this._internalAbstractMeshDataInfo._material&&this._internalAbstractMeshDataInfo._material.meshMap&&(this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId]=void 0),this._internalAbstractMeshDataInfo._material=n,n&&n.meshMap&&(n.meshMap[this.uniqueId]=this),this.onMaterialChangedObservable.hasObservers()&&this.onMaterialChangedObservable.notifyObservers(this),this.subMeshes&&(this.resetDrawCache(void 0,n==null),this._unBindEffect()))}getMaterialForRenderPass(n){return this._internalAbstractMeshDataInfo._materialForRenderPass?.[n]}setMaterialForRenderPass(n,l){this.resetDrawCache(n),this._internalAbstractMeshDataInfo._materialForRenderPass||(this._internalAbstractMeshDataInfo._materialForRenderPass=[]);const r=this._internalAbstractMeshDataInfo._materialForRenderPass[n];r?.meshMap?.[this.uniqueId]&&(r.meshMap[this.uniqueId]=void 0),this._internalAbstractMeshDataInfo._materialForRenderPass[n]=l,l&&l.meshMap&&(l.meshMap[this.uniqueId]=this)}_mayRenderWithMaterial(n,l){if(this.getMaterialForRenderPass!==a.prototype.getMaterialForRenderPass)return!0;const r=this.material;if(r===n||!r||r.getSubMaterial!==void 0)return!0;const o=this._internalAbstractMeshDataInfo._materialForRenderPass;if(o){const c=Math.min(l.length,o.length);for(let f=0;f<c;f++){const u=o[f];if(u&&l[f]&&(u===n||u.getSubMaterial!==void 0))return!0}}return!1}get receiveShadows(){return this._internalAbstractMeshDataInfo._receiveShadows}set receiveShadows(n){this._internalAbstractMeshDataInfo._receiveShadows!==n&&(this._internalAbstractMeshDataInfo._receiveShadows=n,this._markSubMeshesAsLightDirty())}get hasVertexAlpha(){return this._internalAbstractMeshDataInfo._hasVertexAlpha}set hasVertexAlpha(n){this._internalAbstractMeshDataInfo._hasVertexAlpha!==n&&(this._internalAbstractMeshDataInfo._hasVertexAlpha=n,this._markSubMeshesAsAttributesDirty(),this._markSubMeshesAsMiscDirty())}get useVertexColors(){return this._internalAbstractMeshDataInfo._useVertexColors}set useVertexColors(n){this._internalAbstractMeshDataInfo._useVertexColors!==n&&(this._internalAbstractMeshDataInfo._useVertexColors=n,this._markSubMeshesAsAttributesDirty())}get computeBonesUsingShaders(){return this._internalAbstractMeshDataInfo._computeBonesUsingShaders}set computeBonesUsingShaders(n){this._internalAbstractMeshDataInfo._computeBonesUsingShaders!==n&&(this._internalAbstractMeshDataInfo._computeBonesUsingShaders=n,this._markSubMeshesAsAttributesDirty())}get numBoneInfluencers(){return this._internalAbstractMeshDataInfo._numBoneInfluencers}set numBoneInfluencers(n){this._internalAbstractMeshDataInfo._numBoneInfluencers!==n&&(this._internalAbstractMeshDataInfo._numBoneInfluencers=n,this._markSubMeshesAsAttributesDirty())}get applyFog(){return this._internalAbstractMeshDataInfo._applyFog}set applyFog(n){this._internalAbstractMeshDataInfo._applyFog!==n&&(this._internalAbstractMeshDataInfo._applyFog=n,this._markSubMeshesAsMiscDirty())}get enableDistantPicking(){return this._internalAbstractMeshDataInfo._enableDistantPicking}set enableDistantPicking(n){this._internalAbstractMeshDataInfo._enableDistantPicking=n}get layerMask(){return this._internalAbstractMeshDataInfo._layerMask}set layerMask(n){n!==this._internalAbstractMeshDataInfo._layerMask&&(this._internalAbstractMeshDataInfo._layerMask=n,this._resyncLightSources())}get collisionMask(){return this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask}set collisionMask(n){this._internalAbstractMeshDataInfo._meshCollisionData._collisionMask=isNaN(n)?-1:n}get collisionResponse(){return this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse}set collisionResponse(n){this._internalAbstractMeshDataInfo._meshCollisionData._collisionResponse=n}get collisionGroup(){return this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup}set collisionGroup(n){this._internalAbstractMeshDataInfo._meshCollisionData._collisionGroup=isNaN(n)?-1:n}get surroundingMeshes(){return this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes}set surroundingMeshes(n){this._internalAbstractMeshDataInfo._meshCollisionData._surroundingMeshes=n}get lightSources(){return this._lightSources}set skeleton(n){const l=this._internalAbstractMeshDataInfo._skeleton;l&&l.needInitialSkinMatrix&&l._unregisterMeshWithPoseMatrix(this),n&&n.needInitialSkinMatrix&&n._registerMeshWithPoseMatrix(this),this._internalAbstractMeshDataInfo._skeleton=n,this._internalAbstractMeshDataInfo._skeleton||(this._bonesTransformMatrices=null),this._markSubMeshesAsAttributesDirty()}get skeleton(){return this._internalAbstractMeshDataInfo._skeleton}constructor(n,l=null){switch(super(n,l,!1),this._internalAbstractMeshDataInfo=new nd,this._waitingMaterialId=null,this._waitingMorphTargetManagerId=null,this._waitingSkeletonId=null,this._waitingSkeletonUniqueId=null,this.cullingStrategy=a.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY,this.onCollideObservable=new ue,this.onCollisionPositionChangeObservable=new ue,this.onMaterialChangedObservable=new ue,this.definedFacingForward=!0,this._occlusionQuery=null,this._renderingGroup=null,this.alphaIndex=Number.MAX_VALUE,this.isPickable=a.DefaultIsPickable,this.isNearPickable=!1,this.isNearGrabbable=!1,this.showSubMeshesBoundingBox=!1,this.isBlocker=!1,this.enablePointerMoveEvents=!1,this.outlineColor=oe.Red(),this.outlineWidth=.02,this.overlayColor=oe.Red(),this.overlayAlpha=.5,this.useOctreeForRenderingSelection=!0,this.useOctreeForPicking=!0,this.useOctreeForCollisions=!0,this.alwaysSelectAsActiveMesh=!1,this.doNotSyncBoundingInfo=!1,this.actionManager=null,this.ellipsoid=new G(.5,1,.5),this.ellipsoidOffset=new G(0,0,0),this.edgesWidth=1,this.edgesColor=new Oe(1,0,0,1),this._edgesRenderer=null,this._masterMesh=null,this._boundingInfo=null,this._boundingInfoIsDirty=!0,this._renderId=0,this._intersectionsInProgress=new Array,this._unIndexed=!1,this._lightSources=new Array,this._waitingData={lods:null,actions:null,freezeWorldMatrix:null},this._bonesTransformMatrices=null,this._transformMatrixTexture=null,this.onRebuildObservable=new ue,this._canCreateUniformBuffer=!1,this._onCollisionPositionChange=(r,o,c=null)=>{o.subtractToRef(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions,this._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions),this._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions.length()>Xu.CollisionsEpsilon&&this.position.addInPlace(this._internalAbstractMeshDataInfo._meshCollisionData._diffPositionForCollisions),c&&this.onCollideObservable.notifyObservers(c),this.onCollisionPositionChangeObservable.notifyObservers(this.position)},l=this.getScene(),this.layerMask=l.defaultRenderableLayerMask,l.addMesh(this),this._resyncLightSources(),this._uniformBuffer=new _l(this.getScene().getEngine(),void 0,void 0,n,!this.getScene().getEngine().isWebGPU),this._buildUniformLayout(),this._canCreateUniformBuffer=!0,l.performancePriority){case 2:this.doNotSyncBoundingInfo=!0;case 1:this.alwaysSelectAsActiveMesh=!0,this.isPickable=!1;break}}_buildUniformLayout(){this._uniformBuffer.addUniform("world",16),this._uniformBuffer.addUniform("visibility",1)}transferToEffect(n){const l=this._uniformBuffer;!this._canCreateUniformBuffer&&l.useUbo||(l.updateMatrix("world",n),l.updateFloat("visibility",this._internalAbstractMeshDataInfo._visibility),l.update())}_transferToEffectIfAllocated(n){this.transferToEffect===a.prototype.transferToEffect&&this._uniformBuffer.useUbo&&!this._uniformBuffer.getBuffer()||this.transferToEffect(n)}getMeshUniformBuffer(){return this._canCreateUniformBuffer&&this._uniformBuffer.create(),this._uniformBuffer}get _isGaussianSplatting(){return!1}getClassName(){return"AbstractMesh"}toString(n){let l="Name: "+this.name+", isInstance: "+(this.getClassName()==="InstancedMesh"?"YES":"NO");l+=", # of submeshes: "+(this.subMeshes?this.subMeshes.length:0);const r=this._internalAbstractMeshDataInfo._skeleton;return r&&(l+=", skeleton: "+r.name),n&&(l+=", billboard mode: "+["NONE","X","Y",null,"Z",null,null,"ALL"][this.billboardMode],l+=", freeze wrld mat: "+(this._isWorldMatrixFrozen||this._waitingData.freezeWorldMatrix?"YES":"NO")),l}_getEffectiveParent(){return this._masterMesh&&this.billboardMode!==Je.BILLBOARDMODE_NONE?this._masterMesh:super._getEffectiveParent()}_getActionManagerForTrigger(n,l=!0){if(this.actionManager&&(l||this.actionManager.isRecursive))if(n){if(this.actionManager.hasSpecificTrigger(n))return this.actionManager}else return this.actionManager;return this.parent?this.parent._getActionManagerForTrigger(n,!1):null}_releaseRenderPassId(n){}_rebuild(n=!1){if(this.onRebuildObservable.notifyObservers(this),this._occlusionQuery!==null&&(this._occlusionQuery=null),!!this.subMeshes){for(const l of this.subMeshes)l._rebuild();this.resetDrawCache()}}_resyncLightSources(){this._lightSources.length=0;for(const n of this.getScene().lights)n.isEnabled()&&n.canAffectMesh(this)&&this._lightSources.push(n);this._markSubMeshesAsLightDirty()}_resyncLightSource(n){const l=n.isEnabled()&&n.canAffectMesh(this),r=this._lightSources.indexOf(n);let o=!1;if(r===-1){if(!l)return;this._lightSources.push(n)}else{if(l)return;o=!0,this._lightSources.splice(r,1)}this._markSubMeshesAsLightDirty(o)}_unBindEffect(){for(const n of this.subMeshes)n.setEffect(null)}_removeLightSource(n,l){const r=this._lightSources.indexOf(n);r!==-1&&(this._lightSources.splice(r,1),this._markSubMeshesAsLightDirty(l))}_markSubMeshesAsDirty(n){if(this.subMeshes)for(const l of this.subMeshes)for(let r=0;r<l._drawWrappers.length;++r){const o=l._drawWrappers[r];!o||!o.defines||!o.defines.markAllAsDirty||n(o.defines)}}_markSubMeshesAsLightDirty(n=!1){this._markSubMeshesAsDirty(l=>l.markAsLightDirty(n))}_markSubMeshesAsAttributesDirty(){this._markSubMeshesAsDirty(n=>n.markAsAttributesDirty())}_markSubMeshesAsMiscDirty(){this._markSubMeshesAsDirty(n=>n.markAsMiscDirty())}markAsDirty(n){return this._currentRenderId=Number.MAX_VALUE,super.markAsDirty(n),this._isDirty=!0,this}resetDrawCache(n,l=!1){if(this.subMeshes)for(const r of this.subMeshes)r.resetDrawCache(n,l)}get isBlocked(){return!1}getLOD(n){return this}getTotalVertices(){return 0}getTotalIndices(){return 0}getIndices(){return null}getVerticesData(n){return null}setVerticesData(n,l,r,o){return this}updateVerticesData(n,l,r,o){return this}setIndices(n,l){return this}isVerticesDataPresent(n){return!1}getBoundingInfo(){return this._masterMesh?this._masterMesh.getBoundingInfo():(this._boundingInfoIsDirty&&(this._boundingInfoIsDirty=!1,this._updateBoundingInfo()),this._boundingInfo)}getRawBoundingInfo(){return this.rawBoundingInfo??this.getBoundingInfo()}setBoundingInfo(n){return this._boundingInfo=n,this}get hasBoundingInfo(){return this._boundingInfo!==null}buildBoundingInfo(n,l,r){return this._boundingInfo=new Ft(n,l,r),this._boundingInfo}normalizeToUnitCube(n=!0,l=!1,r){return super.normalizeToUnitCube(n,l,r)}get useBones(){return this.skeleton&&this.getScene().skeletonsEnabled&&this.isVerticesDataPresent(A.MatricesIndicesKind)&&this.isVerticesDataPresent(A.MatricesWeightsKind)}_preActivate(){}_preActivateForIntermediateRendering(n){}_activate(n,l){return this._renderId=n,!0}_postActivate(){}_freeze(){}_unFreeze(){}getWorldMatrix(){return this._masterMesh&&this.billboardMode===Je.BILLBOARDMODE_NONE?this._masterMesh.getWorldMatrix():super.getWorldMatrix()}_getWorldMatrixDeterminant(){return this._masterMesh?this._masterMesh._getWorldMatrixDeterminant():super._getWorldMatrixDeterminant()}get isAnInstance(){return!1}get hasInstances(){return!1}get hasThinInstances(){return!1}movePOV(n,l,r){return this.position.addInPlace(this.calcMovePOV(n,l,r)),this}calcMovePOV(n,l,r){const o=new $;(this.rotationQuaternion?this.rotationQuaternion:he.RotationYawPitchRoll(this.rotation.y,this.rotation.x,this.rotation.z)).toRotationMatrix(o);const f=G.Zero(),u=this.definedFacingForward?-1:1;return G.TransformCoordinatesFromFloatsToRef(n*u,l,r*u,o,f),f}rotatePOV(n,l,r){return this.rotation.addInPlace(this.calcRotatePOV(n,l,r)),this}calcRotatePOV(n,l,r){const o=this.definedFacingForward?1:-1;return new G(n*o,l,r*o)}_refreshBoundingInfo(n,l){if(n){const r=hl(n,0,this.getTotalVertices(),l);this._boundingInfo?this._boundingInfo.reConstruct(r.minimum,r.maximum):this._boundingInfo=new Ft(r.minimum,r.maximum)}if(this.subMeshes)for(let r=0;r<this.subMeshes.length;r++)this.subMeshes[r].refreshBoundingInfo(n);this._updateBoundingInfo()}_refreshBoundingInfoDirect(n){if(this._boundingInfo?this._boundingInfo.reConstruct(n.minimum,n.maximum):this._boundingInfo=new Ft(n.minimum,n.maximum),this.subMeshes)for(let l=0;l<this.subMeshes.length;l++)this.subMeshes[l].refreshBoundingInfo(null);this._updateBoundingInfo()}static _ApplySkeleton(n,l,r,o,c,f,u){ed(n,l,r,o,c,f,u)}_getData(n,l,r=A.PositionKind){const o=n.cache,c=_=>{if(o){const g=o._vertexData||(o._vertexData={});return g[_]||this.copyVerticesData(_,g),g[_]}return this.getVerticesData(_)};if(l||(l=c(r)),!l)return null;const f=!!(n.applyMorph&&this.morphTargetManager||n.applySkeleton&&this.skeleton||n.applyBakedVertexAnimation&&this.bakedVertexAnimationManager?.isEnabled);o?(o._outputData?o._outputData.set(l):o._outputData=new Float32Array(l),l=o._outputData):f&&(l=l.slice()),n.applyMorph&&this.morphTargetManager&&$h(l,r,this.morphTargetManager);const u=this.bakedVertexAnimationManager;let d=!1;if(n.applyBakedVertexAnimation&&u?.isEnabled){const _=c(A.MatricesIndicesKind),g=c(A.MatricesWeightsKind);if(g&&_){const E=this.numBoneInfluencers>4,m=E?c(A.MatricesIndicesExtraKind):null,S=E?c(A.MatricesWeightsExtraKind):null;d=id(l,r,u,n.bakedVertexAnimationSettings??u.animationParameters,_,g,m,S,this.numBoneInfluencers)}}if(!d&&n.applySkeleton&&this.skeleton){const _=c(A.MatricesIndicesKind),g=c(A.MatricesWeightsKind);if(g&&_){const E=this.numBoneInfluencers>4,m=E?c(A.MatricesIndicesExtraKind):null,S=E?c(A.MatricesWeightsExtraKind):null,C=this.skeleton.getTransformMatrices(this);a._ApplySkeleton(l,r,C,_,g,m,S)}}if(n.updatePositionsArray!==!1&&r===A.PositionKind&&!f)this._internalAbstractMeshDataInfo._positions=null,this.geometry?._resetPointsArrayCache();else if(n.updatePositionsArray!==!1&&r===A.PositionKind){const _=this._internalAbstractMeshDataInfo._positions||[],g=_.length;if(_.length=l.length/3,g<_.length)for(let E=g;E<_.length;E++)_[E]=new G;for(let E=0,m=0;E<_.length;E++,m+=3)_[E].copyFromFloats(l[m],l[m+1],l[m+2]);this._internalAbstractMeshDataInfo._positions=_}return l}getNormalsData(n=!1,l=!1){return this._getData({applySkeleton:n,applyMorph:l,updatePositionsArray:!1},null,A.NormalKind)}getPositionData(n=!1,l=!1,r=null){return this._getData({applySkeleton:n,applyMorph:l,updatePositionsArray:!1},r,A.PositionKind)}_updateBoundingInfo(){return this._boundingInfo?this._boundingInfo.update(this.worldMatrixFromCache):this._boundingInfo=new Ft(G.Zero(),G.Zero(),this.worldMatrixFromCache),this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache),this}_updateSubMeshesBoundingInfo(n){if(!this.subMeshes)return this;const l=this.subMeshes.length;for(let r=0;r<l;r++){const o=this.subMeshes[r];(l>1||!o.IsGlobal)&&o.updateBoundingInfo(n)}return this}_afterComputeWorldMatrix(){this.doNotSyncBoundingInfo||(this._boundingInfoIsDirty=!0)}isInFrustum(n){return this.getBoundingInfo().isInFrustum(n,this.cullingStrategy)}isCompletelyInFrustum(n){return this.getBoundingInfo().isCompletelyInFrustum(n)}intersectsMesh(n,l=!1,r){const o=this.getBoundingInfo(),c=n.getBoundingInfo();if(o.intersects(c,l))return!0;if(r){for(const f of this.getChildMeshes())if(f.intersectsMesh(n,l,!0))return!0}return!1}intersectsPoint(n){return this.getBoundingInfo().intersectsPoint(n)}get checkCollisions(){return this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions}set checkCollisions(n){this._internalAbstractMeshDataInfo._meshCollisionData._checkCollisions=n}get collider(){return this._internalAbstractMeshDataInfo._meshCollisionData._collider}moveWithCollisions(n,l=!0){this.getAbsolutePosition().addToRef(this.ellipsoidOffset,this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions);const o=this.getScene().collisionCoordinator;return this._internalAbstractMeshDataInfo._meshCollisionData._collider||(this._internalAbstractMeshDataInfo._meshCollisionData._collider=o.createCollider()),this._internalAbstractMeshDataInfo._meshCollisionData._collider._radius=this.ellipsoid,o.getNewPosition(this._internalAbstractMeshDataInfo._meshCollisionData._oldPositionForCollisions,n,this._internalAbstractMeshDataInfo._meshCollisionData._collider,this.collisionRetryCount,this,this._onCollisionPositionChange,this.uniqueId,l),this}_collideForSubMesh(n,l,r){if(this._generatePointsArray(),!this._positions)return this;if(!n._lastColliderWorldVertices||!n._lastColliderTransformMatrix.equals(l)){n._lastColliderTransformMatrix=l.clone(),n._lastColliderWorldVertices=[],n._trianglePlanes=[];const o=n.verticesStart,c=n.verticesStart+n.verticesCount;for(let f=o;f<c;f++)n._lastColliderWorldVertices.push(G.TransformCoordinates(this._positions[f],l))}return r._collide(n._trianglePlanes,n._lastColliderWorldVertices,this.getIndices(),n.indexStart,n.indexStart+n.indexCount,n.verticesStart,!!n.getMaterial(),this,this._shouldConvertRHS(),n.getMaterial()?.fillMode===7),this}_processCollisionsForSubMeshes(n,l){const r=this._scene.getCollidingSubMeshCandidates(this,n),o=r.length;for(let c=0;c<o;c++){const f=r.data[c];o>1&&!f._checkCollision(n)||this._collideForSubMesh(f,l,n)}return this}_shouldConvertRHS(){return!1}_checkCollision(n){if(!this.getBoundingInfo()._checkCollision(n))return this;const l=te.Matrix[0],r=te.Matrix[1];return $.ScalingToRef(1/n._radius.x,1/n._radius.y,1/n._radius.z,l),this.worldMatrixFromCache.multiplyToRef(l,r),this._processCollisionsForSubMeshes(n,r),this}_generatePointsArray(){return!1}intersects(n,l,r,o=!1,c,f=!1){const u=new Wu,d=this.getClassName(),_=d==="InstancedLinesMesh"||d==="LinesMesh"||d==="GreasedLineMesh"?this.intersectionThreshold:0,g=this.getBoundingInfo();if(!this.subMeshes||!f&&(!n.intersectsSphere(g.boundingSphere,_)||!n.intersectsBox(g.boundingBox,_)))return u;if(o)return u.hit=!f,u.pickedMesh=f?null:this,u.distance=f?0:G.Distance(n.origin,g.boundingSphere.center),u.subMeshId=0,u;if(!this._generatePointsArray())return u;let E=null;const m=this._scene.getIntersectingSubMeshCandidates(this,n),S=m.length;let C=!1;for(let p=0;p<S;p++){const R=m.data[p].getMaterial();if(R&&(R.fillMode==7||R.fillMode==0||R.fillMode==1||R.fillMode==2||R.fillMode==4)){C=!0;break}}if(!C)return u.hit=!0,u.pickedMesh=this,u.distance=G.Distance(n.origin,g.boundingSphere.center),u.subMeshId=-1,u;for(let p=0;p<S;p++){const M=m.data[p];if(S>1&&!f&&!M.canIntersects(n))continue;const R=M.intersects(n,this._positions,this.getIndices(),l,r);if(R&&(l||!E||R.distance<E.distance)&&(E=R,E.subMeshId=M._id,E._internalSubMeshId=p,l))break}if(E){const p=c??this.getWorldMatrix(),M=te.Vector3[0],R=te.Vector3[1];G.TransformCoordinatesToRef(n.origin,p,M),n.direction.scaleToRef(E.distance,R);const D=G.TransformNormal(R,p).addInPlace(M);return u.hit=!0,u.distance=G.Distance(M,D),u.pickedPoint=D,u.pickedMesh=this,u.bu=E.bu||0,u.bv=E.bv||0,u.subMeshFaceId=E.faceId,u.faceId=E.faceId+m.data[E._internalSubMeshId].indexStart/(this.getClassName().indexOf("LinesMesh")!==-1?2:3),u.subMeshId=E.subMeshId,u}return u}clone(n,l,r){return null}releaseSubMeshes(n=!1){if(this.subMeshes)for(;this.subMeshes.length;)this.subMeshes[0].dispose(n);else this.subMeshes=[];return this}dispose(n,l=!1){let r;const o=this.getScene();for(this._scene.useMaterialMeshMap&&this._internalAbstractMeshDataInfo._material&&this._internalAbstractMeshDataInfo._material.meshMap&&(this._internalAbstractMeshDataInfo._material.meshMap[this.uniqueId]=void 0),o.freeActiveMeshes(),o.freeRenderingGroups(),o.renderingManager.maintainStateBetweenFrames&&o.renderingManager.restoreDispachedFlags(),this.actionManager!==void 0&&this.actionManager!==null&&(this.actionManager.disposeWhenUnowned&&!this._scene.meshes.some(u=>u!==this&&u.actionManager===this.actionManager)&&this.actionManager.dispose(),this.actionManager=null),this._internalAbstractMeshDataInfo._skeleton=null,this._transformMatrixTexture&&(this._transformMatrixTexture.dispose(),this._transformMatrixTexture=null),r=0;r<this._intersectionsInProgress.length;r++){const u=this._intersectionsInProgress[r],d=u._intersectionsInProgress.indexOf(this);u._intersectionsInProgress.splice(d,1)}this._intersectionsInProgress.length=0;const c=o.lights;for(const u of c){let d=u.includedOnlyMeshes.indexOf(this);d!==-1&&u.includedOnlyMeshes.splice(d,1),d=u.excludedMeshes.indexOf(this),d!==-1&&u.excludedMeshes.splice(d,1);const _=u.getShadowGenerators();if(_){const g=_.values();for(let E=g.next();E.done!==!0;E=g.next()){const S=E.value.getShadowMap();S&&S.renderList&&(d=S.renderList.indexOf(this),d!==-1&&S.renderList.splice(d,1))}}}this.releaseSubMeshes(o._isDisposing);const f=o.getEngine();if(this._occlusionQuery!==null&&(this.isOcclusionQueryInProgress=!1,f.deleteQuery(this._occlusionQuery),this._occlusionQuery=null),f.wipeCaches(),o.removeMesh(this),this._parentContainer){const u=this._parentContainer.meshes.indexOf(this);u>-1&&this._parentContainer.meshes.splice(u,1),this._parentContainer=null}if(l&&this.material&&(this.material.getClassName()==="MultiMaterial"?this.material.dispose(!1,!0,!0):this.material.dispose(!1,!0)),!n)for(r=0;r<o.particleSystems.length;r++)o.particleSystems[r].emitter===this&&(o.particleSystems[r].dispose(),r--);this._internalAbstractMeshDataInfo._facetData.facetDataEnabled&&this.disableFacetData(),this._canCreateUniformBuffer=!1,this._uniformBuffer.dispose(),this.onAfterWorldMatrixUpdateObservable.clear(),this.onCollideObservable.clear(),this.onCollisionPositionChangeObservable.clear(),this.onRebuildObservable.clear(),super.dispose(n,l)}_initFacetData(){const n=this._internalAbstractMeshDataInfo._facetData;n.facetNormals||(n.facetNormals=[]),n.facetPositions||(n.facetPositions=[]),n.facetPartitioning||(n.facetPartitioning=new Array),n.facetNb=this.getIndices().length/3|0,n.partitioningSubdivisions=n.partitioningSubdivisions?n.partitioningSubdivisions:10,n.partitioningBBoxRatio=n.partitioningBBoxRatio?n.partitioningBBoxRatio:1.01;for(let l=0;l<n.facetNb;l++)n.facetNormals[l]=G.Zero(),n.facetPositions[l]=G.Zero();return n.facetDataEnabled=!0,this}updateFacetData(){const n=this._internalAbstractMeshDataInfo._facetData;n.facetDataEnabled||this._initFacetData();const l=this.getVerticesData(A.PositionKind),r=this.getIndices(),o=this.getVerticesData(A.NormalKind)?.slice(),c=this.getBoundingInfo();if(n.facetDepthSort&&!n.facetDepthSortEnabled){if(n.facetDepthSortEnabled=!0,r instanceof Uint16Array)n.depthSortedIndices=new Uint16Array(r);else if(r instanceof Uint32Array)n.depthSortedIndices=new Uint32Array(r);else{let u=!1;for(let d=0;d<r.length;d++)if(r[d]>65535){u=!0;break}u?n.depthSortedIndices=new Uint32Array(r):n.depthSortedIndices=new Uint16Array(r)}if(n.facetDepthSortFunction=function(u,d){return d.sqDistance-u.sqDistance},!n.facetDepthSortFrom){const u=this.getScene().activeCamera;n.facetDepthSortFrom=u?u.position:G.Zero()}n.depthSortedFacets=[];for(let u=0;u<n.facetNb;u++){const d={ind:u*3,sqDistance:0};n.depthSortedFacets.push(d)}n.invertedMatrix=$.Identity(),n.facetDepthSortOrigin=G.Zero()}n.bbSize.x=c.maximum.x-c.minimum.x>Gt?c.maximum.x-c.minimum.x:Gt,n.bbSize.y=c.maximum.y-c.minimum.y>Gt?c.maximum.y-c.minimum.y:Gt,n.bbSize.z=c.maximum.z-c.minimum.z>Gt?c.maximum.z-c.minimum.z:Gt;let f=n.bbSize.x>n.bbSize.y?n.bbSize.x:n.bbSize.y;if(f=f>n.bbSize.z?f:n.bbSize.z,n.subDiv.max=n.partitioningSubdivisions,n.subDiv.X=Math.floor(n.subDiv.max*n.bbSize.x/f),n.subDiv.Y=Math.floor(n.subDiv.max*n.bbSize.y/f),n.subDiv.Z=Math.floor(n.subDiv.max*n.bbSize.z/f),n.subDiv.X=n.subDiv.X<1?1:n.subDiv.X,n.subDiv.Y=n.subDiv.Y<1?1:n.subDiv.Y,n.subDiv.Z=n.subDiv.Z<1?1:n.subDiv.Z,n.facetParameters.facetNormals=this.getFacetLocalNormals(),n.facetParameters.facetPositions=this.getFacetLocalPositions(),n.facetParameters.facetPartitioning=this.getFacetLocalPartitioning(),n.facetParameters.bInfo=c,n.facetParameters.bbSize=n.bbSize,n.facetParameters.subDiv=n.subDiv,n.facetParameters.ratio=this.partitioningBBoxRatio,n.facetParameters.depthSort=n.facetDepthSort,n.facetDepthSort&&n.facetDepthSortEnabled&&(this.computeWorldMatrix(!0),this._worldMatrix.invertToRef(n.invertedMatrix),G.TransformCoordinatesToRef(n.facetDepthSortFrom,n.invertedMatrix,n.facetDepthSortOrigin),n.facetParameters.distanceTo=n.facetDepthSortOrigin),n.facetParameters.depthSortedFacets=n.depthSortedFacets,o&&Xe.ComputeNormals(l,r,o,n.facetParameters),n.facetDepthSort&&n.facetDepthSortEnabled){n.depthSortedFacets.sort(n.facetDepthSortFunction);const u=n.depthSortedIndices.length/3|0;for(let d=0;d<u;d++){const _=n.depthSortedFacets[d].ind;n.depthSortedIndices[d*3]=r[_],n.depthSortedIndices[d*3+1]=r[_+1],n.depthSortedIndices[d*3+2]=r[_+2]}this.updateIndices(n.depthSortedIndices,void 0,!0)}return this}getFacetLocalNormals(){const n=this._internalAbstractMeshDataInfo._facetData;return n.facetNormals||this.updateFacetData(),n.facetNormals}getFacetLocalPositions(){const n=this._internalAbstractMeshDataInfo._facetData;return n.facetPositions||this.updateFacetData(),n.facetPositions}getFacetLocalPartitioning(){const n=this._internalAbstractMeshDataInfo._facetData;return n.facetPartitioning||this.updateFacetData(),n.facetPartitioning}getFacetPosition(n){const l=G.Zero();return this.getFacetPositionToRef(n,l),l}getFacetPositionToRef(n,l){const r=this.getFacetLocalPositions()[n],o=this.getWorldMatrix();return G.TransformCoordinatesToRef(r,o,l),this}getFacetNormal(n){const l=G.Zero();return this.getFacetNormalToRef(n,l),l}getFacetNormalToRef(n,l){const r=this.getFacetLocalNormals()[n];return G.TransformNormalToRef(r,this.getWorldMatrix(),l),this}getFacetsAtLocalCoordinates(n,l,r){const o=this.getBoundingInfo(),c=this._internalAbstractMeshDataInfo._facetData,f=Math.floor((n-o.minimum.x*c.partitioningBBoxRatio)*c.subDiv.X*c.partitioningBBoxRatio/c.bbSize.x),u=Math.floor((l-o.minimum.y*c.partitioningBBoxRatio)*c.subDiv.Y*c.partitioningBBoxRatio/c.bbSize.y),d=Math.floor((r-o.minimum.z*c.partitioningBBoxRatio)*c.subDiv.Z*c.partitioningBBoxRatio/c.bbSize.z);return f<0||f>c.subDiv.max||u<0||u>c.subDiv.max||d<0||d>c.subDiv.max?null:c.facetPartitioning[f+c.subDiv.max*u+c.subDiv.max*c.subDiv.max*d]}getClosestFacetAtCoordinates(n,l,r,o,c=!1,f=!0){const u=this.getWorldMatrix(),d=te.Matrix[5];u.invertToRef(d);const _=te.Vector3[8];G.TransformCoordinatesFromFloatsToRef(n,l,r,d,_);const g=this.getClosestFacetAtLocalCoordinates(_.x,_.y,_.z,o,c,f);return o&&G.TransformCoordinatesFromFloatsToRef(o.x,o.y,o.z,u,o),g}getClosestFacetAtLocalCoordinates(n,l,r,o,c=!1,f=!0){let u=null,d,_,g,E,m,S,C,p;const M=this.getFacetLocalPositions(),R=this.getFacetLocalNormals(),b=this.getFacetsAtLocalCoordinates(n,l,r);if(!b)return null;let D=Number.MAX_VALUE,L,H,B,F;for(let j=0;j<b.length;j++)H=b[j],B=R[H],F=M[H],E=(n-F.x)*B.x+(l-F.y)*B.y+(r-F.z)*B.z,(!c||c&&f&&E>=0||c&&!f&&E<=0)&&(E=B.x*F.x+B.y*F.y+B.z*F.z,m=-(B.x*n+B.y*l+B.z*r-E)/(B.x*B.x+B.y*B.y+B.z*B.z),S=n+B.x*m,C=l+B.y*m,p=r+B.z*m,d=S-n,_=C-l,g=p-r,L=d*d+_*_+g*g,L<D&&(D=L,u=H,o&&(o.x=S,o.y=C,o.z=p)));return u}getFacetDataParameters(){return this._internalAbstractMeshDataInfo._facetData.facetParameters}disableFacetData(){const n=this._internalAbstractMeshDataInfo._facetData;return n.facetDataEnabled&&(n.facetDataEnabled=!1,n.facetPositions=[],n.facetNormals=[],n.facetPartitioning=new Array,n.facetParameters={},n.depthSortedIndices=new Uint32Array(0)),this}updateIndices(n,l,r=!1){return this}createNormals(n){const l=this.getVerticesData(A.PositionKind),r=this.getIndices();let o;return this.isVerticesDataPresent(A.NormalKind)?o=this.getVerticesData(A.NormalKind):o=[],Xe.ComputeNormals(l,r,o,{useRightHandedSystem:this.getScene().useRightHandedSystem}),this.setVerticesData(A.NormalKind,o,n),this}async optimizeIndicesAsync(){const n=this.getIndices();if(!n)return this;const{OptimizeIndices:l}=await Promise.resolve().then(function(){return Ud});return l(n),this.setIndices(n,this.getTotalVertices()),this}alignWithNormal(n,l){l||(l=ml.Y);const r=te.Vector3[0],o=te.Vector3[1];return G.CrossToRef(l,n,o),G.CrossToRef(n,o,r),this.rotationQuaternion?he.RotationQuaternionFromAxisToRef(r,n,o,this.rotationQuaternion):G.RotationFromAxisToRef(r,n,o,this.rotation),this}_checkOcclusionQuery(n=!1){return!1}disableEdgesRendering(){throw Ee("EdgesRenderer")}enableEdgesRendering(n,l,r){throw Ee("EdgesRenderer")}getConnectedParticleSystems(){return this._scene.particleSystems.filter(n=>n.emitter===this)}},(()=>{const s=typeof Symbol=="function"&&Symbol.metadata?Object.create(e[Symbol.metadata]??null):void 0;i=[Ui.filter((...n)=>!Array.isArray(n[0])&&!Array.isArray(n[3])&&!Array.isArray(n[4])&&!Array.isArray(n[5])&&!Array.isArray(n[6]))],O(a,null,i,{kind:"method",name:"_ApplySkeleton",static:!0,private:!1,access:{has:n=>"_ApplySkeleton"in n,get:n=>n._ApplySkeleton},metadata:s},null,t),s&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:s})})(),a.OCCLUSION_TYPE_NONE=(v(a,t),0),a.OCCLUSION_TYPE_OPTIMISTIC=1,a.OCCLUSION_TYPE_STRICT=2,a.OCCLUSION_ALGORITHM_TYPE_ACCURATE=0,a.OCCLUSION_ALGORITHM_TYPE_CONSERVATIVE=1,a.CULLINGSTRATEGY_STANDARD=0,a.CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY=1,a.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION=2,a.CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY=3,a.DefaultIsPickable=!0,a})();(wl=le.prototype).createOrUpdateSubmeshesOctree??(wl.createOrUpdateSubmeshesOctree=Ge("AbstractMesh","createOrUpdateSubmeshesOctree")),(Vl=le.prototype).getPhysicsImpostor??(Vl.getPhysicsImpostor=Ge("AbstractMesh","getPhysicsImpostor")),(kl=le.prototype).setPhysicsLinkWith??(kl.setPhysicsLinkWith=Ge("AbstractMesh","setPhysicsLinkWith")),Object.getOwnPropertyDescriptor(le.prototype,"occlusionRetryCount")||Object.defineProperty(le.prototype,"occlusionRetryCount",we("AbstractMesh","occlusionRetryCount")),Object.getOwnPropertyDescriptor(le.prototype,"occlusionType")||Object.defineProperty(le.prototype,"occlusionType",we("AbstractMesh","occlusionType")),Object.getOwnPropertyDescriptor(le.prototype,"occlusionQueryAlgorithmType")||Object.defineProperty(le.prototype,"occlusionQueryAlgorithmType",we("AbstractMesh","occlusionQueryAlgorithmType")),Object.getOwnPropertyDescriptor(le.prototype,"isOccluded")||Object.defineProperty(le.prototype,"isOccluded",we("AbstractMesh","isOccluded")),Object.getOwnPropertyDescriptor(le.prototype,"isOcclusionQueryInProgress")||Object.defineProperty(le.prototype,"isOcclusionQueryInProgress",we("AbstractMesh","isOcclusionQueryInProgress")),Object.getOwnPropertyDescriptor(le.prototype,"forceRenderingWhenOccluded")||Object.defineProperty(le.prototype,"forceRenderingWhenOccluded",we("AbstractMesh","forceRenderingWhenOccluded")),Object.getOwnPropertyDescriptor(le.prototype,"occlusionForRenderPassId")||Object.defineProperty(le.prototype,"occlusionForRenderPassId",we("AbstractMesh","occlusionForRenderPassId")),Object.getOwnPropertyDescriptor(le.prototype,"decalMap")||Object.defineProperty(le.prototype,"decalMap",we("AbstractMesh","decalMap")),Object.getOwnPropertyDescriptor(le.prototype,"instancedBuffers")||Object.defineProperty(le.prototype,"instancedBuffers",we("AbstractMesh","instancedBuffers")),Object.getOwnPropertyDescriptor(le.prototype,"physicsImpostor")||Object.defineProperty(le.prototype,"physicsImpostor",we("AbstractMesh","physicsImpostor")),Object.getOwnPropertyDescriptor(le.prototype,"showBoundingBox")||Object.defineProperty(le.prototype,"showBoundingBox",we("AbstractMesh","showBoundingBox")),Object.getOwnPropertyDescriptor(le.prototype,"edgesRenderer")||Object.defineProperty(le.prototype,"edgesRenderer",we("AbstractMesh","edgesRenderer")),Object.getOwnPropertyDescriptor(le.prototype,"renderOutline")||Object.defineProperty(le.prototype,"renderOutline",we("AbstractMesh","renderOutline")),Object.getOwnPropertyDescriptor(le.prototype,"renderOverlay")||Object.defineProperty(le.prototype,"renderOverlay",we("AbstractMesh","renderOverlay"));class us extends de{get subMaterials(){return this._subMaterials}set subMaterials(e){this._subMaterials=e,this._hookArray(e)}getChildren(){return this.subMaterials}constructor(e,t){super(e,t,!0),this._waitingSubMaterialsUniqueIds=[],this.getScene().addMultiMaterial(this),this.subMaterials=[],this._storeEffectOnSubMeshes=!0}_hookArray(e){const t=e.push;e.push=(...s)=>{const n=t.apply(e,s);return this._markAllSubMeshesAsTexturesDirty(),n};const i=e.splice;e.splice=(s,n)=>{const l=i.call(e,s,n??e.length);return this._markAllSubMeshesAsTexturesDirty(),l}}getSubMaterial(e){return e<0||e>=this.subMaterials.length?this.getScene().defaultMaterial:this.subMaterials[e]}getActiveTextures(){return super.getActiveTextures().concat(...this.subMaterials.map(e=>e?e.getActiveTextures():[]))}hasTexture(e){if(super.hasTexture(e))return!0;for(let t=0;t<this.subMaterials.length;t++)if(this.subMaterials[t]?.hasTexture(e))return!0;return!1}getClassName(){return"MultiMaterial"}isReadyForSubMesh(e,t,i){for(let s=0;s<this.subMaterials.length;s++){const n=this.subMaterials[s];if(n){if(n._storeEffectOnSubMeshes){if(!n.isReadyForSubMesh(e,t,i))return!1;continue}if(!n.isReady(e))return!1}}return!0}clone(e,t){const i=new us(e,this.getScene());for(let s=0;s<this.subMaterials.length;s++){let n;const l=this.subMaterials[s];t&&l?n=l.clone(e+"-"+l.name):n=this.subMaterials[s],i.subMaterials.push(n)}return i}serialize(){const e={};e.name=this.name,e.id=this.id,e.uniqueId=this.uniqueId,Re&&(e.tags=Re.GetTags(this)),e.materialsUniqueIds=[],e.materials=[];for(let t=0;t<this.subMaterials.length;t++){const i=this.subMaterials[t];i?(e.materialsUniqueIds.push(i.uniqueId),e.materials.push(i.id)):(e.materialsUniqueIds.push(null),e.materials.push(null))}return e}dispose(e,t,i){const s=this.getScene();if(!s)return;if(i)for(let l=0;l<this.subMaterials.length;l++){const r=this.subMaterials[l];r&&r.dispose(e,t)}const n=s.multiMaterials.indexOf(this);n>=0&&s.multiMaterials.splice(n,1),super.dispose(e,t)}}class rd{constructor(e,t){this.distanceOrScreenCoverage=e,this.mesh=t}}var Xl,Wl,zl,Yl,Kl,Ql,ql,jl,Zl,Jl,$l,ec,tc,ic;class sc{constructor(){this.batchCache=new nc(this),this.batchCacheReplacementModeInFrozenMode=new nc(this),this.instancesBufferSize=512*4}}class ad{constructor(){this.renderPasses={}}}class nc{constructor(e){this.parent=e,this.mustReturn=!1,this.visibleInstances=new Array,this.renderSelf=[],this.hardwareInstancedRendering=[]}}class od{constructor(){this.instancesCount=0,this.matrixBuffer=null,this.previousMatrixBuffer=null,this.matrixBufferSize=512,this.matrixData=null,this.boundingVectors=[],this.worldMatrices=null}}class ld{constructor(){this._areNormalsFrozen=!1,this._source=null,this.meshMap=null,this._preActivateId=-1,this._LODLevels=new Array,this._useLODScreenCoverage=!1,this._effectiveMaterial=null,this._forcedInstanceCount=0,this._overrideRenderingFillMode=null}}const St={source:null,parent:null,doNotCloneChildren:!1,clonePhysicsImpostor:!0,cloneThinInstances:!1};class K extends le{static _GetDefaultSideOrientation(e){return e||K.FRONTSIDE}get useLODScreenCoverage(){return this._internalMeshDataInfo._useLODScreenCoverage}set useLODScreenCoverage(e){this._internalMeshDataInfo._useLODScreenCoverage=e,this._sortLODLevels()}get computeBonesUsingShaders(){return this._internalAbstractMeshDataInfo._computeBonesUsingShaders}set computeBonesUsingShaders(e){this._internalAbstractMeshDataInfo._computeBonesUsingShaders!==e&&(e&&this._internalMeshDataInfo._sourcePositions&&(this.setVerticesData(A.PositionKind,this._internalMeshDataInfo._sourcePositions,!0),this._internalMeshDataInfo._sourceNormals&&this.setVerticesData(A.NormalKind,this._internalMeshDataInfo._sourceNormals,!0),this._internalMeshDataInfo._sourcePositions=null,this._internalMeshDataInfo._sourceNormals=null),this._internalAbstractMeshDataInfo._computeBonesUsingShaders=e,this._markSubMeshesAsAttributesDirty())}get onBeforeRenderObservable(){return this._internalMeshDataInfo._onBeforeRenderObservable||(this._internalMeshDataInfo._onBeforeRenderObservable=new ue),this._internalMeshDataInfo._onBeforeRenderObservable}get onBeforeBindObservable(){return this._internalMeshDataInfo._onBeforeBindObservable||(this._internalMeshDataInfo._onBeforeBindObservable=new ue),this._internalMeshDataInfo._onBeforeBindObservable}get onAfterRenderObservable(){return this._internalMeshDataInfo._onAfterRenderObservable||(this._internalMeshDataInfo._onAfterRenderObservable=new ue),this._internalMeshDataInfo._onAfterRenderObservable}get onBetweenPassObservable(){return this._internalMeshDataInfo._onBetweenPassObservable||(this._internalMeshDataInfo._onBetweenPassObservable=new ue),this._internalMeshDataInfo._onBetweenPassObservable}get onBeforeDrawObservable(){return this._internalMeshDataInfo._onBeforeDrawObservable||(this._internalMeshDataInfo._onBeforeDrawObservable=new ue),this._internalMeshDataInfo._onBeforeDrawObservable}set onBeforeDraw(e){this._onBeforeDrawObserver&&this.onBeforeDrawObservable.remove(this._onBeforeDrawObserver),this._onBeforeDrawObserver=this.onBeforeDrawObservable.add(e)}get hasInstances(){return this.instances.length>0}get hasThinInstances(){return(this.forcedInstanceCount||this._thinInstanceDataStorage.instancesCount||0)>0}get forcedInstanceCount(){return this._internalMeshDataInfo._forcedInstanceCount}set forcedInstanceCount(e){this._internalMeshDataInfo._forcedInstanceCount=e}get sideOrientation(){return this._internalMeshDataInfo._sideOrientation}set sideOrientation(e){this._internalMeshDataInfo._sideOrientation=e,this._internalAbstractMeshDataInfo._sideOrientationHint=this._scene.useRightHandedSystem&&e===1||!this._scene.useRightHandedSystem&&e===0}get _effectiveSideOrientation(){return this._internalMeshDataInfo._effectiveSideOrientation}_getDrawSideOrientation(e,t=this){if(this._instanceDataStorage.isFrozen||!e.backFaceCulling&&e.sideOrientation===null&&!e._twoSidedLighting)return this._internalMeshDataInfo._effectiveSideOrientation;const i=e._getEffectiveOrientation(this);return t._getWorldMatrixDeterminant()<0?i===de.ClockWiseSideOrientation?de.CounterClockWiseSideOrientation:de.ClockWiseSideOrientation:i}get overrideMaterialSideOrientation(){return this.sideOrientation}set overrideMaterialSideOrientation(e){this.sideOrientation=e,this.material&&(this.material.sideOrientation=null)}get overrideRenderingFillMode(){return this._internalMeshDataInfo._overrideRenderingFillMode}set overrideRenderingFillMode(e){this._internalMeshDataInfo._overrideRenderingFillMode=e}get material(){return this._internalAbstractMeshDataInfo._material}set material(e){e&&(this.material&&this.material.sideOrientation===null||this._internalAbstractMeshDataInfo._sideOrientationHint)&&(e.sideOrientation=null),this._setMaterial(e)}get source(){return this._internalMeshDataInfo._source}get cloneMeshMap(){return this._internalMeshDataInfo.meshMap}get isUnIndexed(){return this._unIndexed}set isUnIndexed(e){this._unIndexed!==e&&(this._unIndexed=e,this._markSubMeshesAsAttributesDirty())}get worldMatrixInstancedBuffer(){const e=this._instanceDataStorage.useMonoDataStorageRenderPass?this._instanceDataStorage.dataStorageRenderPass:this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];return e?e.instancesData:void 0}get previousWorldMatrixInstancedBuffer(){const e=this._instanceDataStorage.useMonoDataStorageRenderPass?this._instanceDataStorage.dataStorageRenderPass:this._instanceDataStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];return e?e.instancesPreviousData:void 0}get manualUpdateOfWorldMatrixInstancedBuffer(){return this._instanceDataStorage.manualUpdate}set manualUpdateOfWorldMatrixInstancedBuffer(e){this._instanceDataStorage.manualUpdate=e}get manualUpdateOfPreviousWorldMatrixInstancedBuffer(){return this._instanceDataStorage.previousManualUpdate}set manualUpdateOfPreviousWorldMatrixInstancedBuffer(e){this._instanceDataStorage.previousManualUpdate=e}get forceWorldMatrixInstancedBufferUpdate(){return this._instanceDataStorage.forceMatrixUpdates}set forceWorldMatrixInstancedBufferUpdate(e){this._instanceDataStorage.forceMatrixUpdates=e}_copySource(e,t,i=!0,s=!1){const n=this.getScene();if(e._geometry&&e._geometry.applyToMesh(this),ds.DeepCopy(e,this,["name","material","skeleton","instances","parent","uniqueId","source","metadata","morphTargetManager","hasInstances","worldMatrixInstancedBuffer","previousWorldMatrixInstancedBuffer","hasLODLevels","geometry","isBlocked","areNormalsFrozen","facetNb","isFacetDataEnabled","lightSources","useBones","isAnInstance","collider","edgesRenderer","forward","up","right","absolutePosition","absoluteScaling","absoluteRotationQuaternion","isWorldMatrixFrozen","nonUniformScaling","behaviors","worldMatrixFromCache","hasThinInstances","cloneMeshMap","hasBoundingInfo","physicsBody","physicsImpostor"],["_poseMatrix"]),this._internalMeshDataInfo._source=e,n.useClonedMeshMap&&(e._internalMeshDataInfo.meshMap||(e._internalMeshDataInfo.meshMap={}),e._internalMeshDataInfo.meshMap[this.uniqueId]=this),this._originalBuilderSideOrientation=e._originalBuilderSideOrientation,this._creationDataStorage=e._creationDataStorage,e._ranges){const l=e._ranges;for(const r in l)Object.prototype.hasOwnProperty.call(l,r)&&l[r]&&this.createAnimationRange(r,l[r].from,l[r].to)}if(e.metadata&&e.metadata.clone?this.metadata=e.metadata.clone():this.metadata=e.metadata,this._internalMetadata=e._internalMetadata,this.meshBlendingTag=e.meshBlendingTag,Re&&Re.HasTags(e)&&Re.AddTagsTo(this,Re.GetTags(e,!0)),this.setEnabled(e.isEnabled(!1)),this.parent=e.parent,this.setPivotMatrix(e.getPivotMatrix(),this._postMultiplyPivotMatrix),this.id=this.name+"."+e.id,this.material=e.material,!t){const l=e.getDescendants(!0);for(let r=0;r<l.length;r++){const o=l[r];o._isMesh?(St.parent=this,St.doNotCloneChildren=t,St.clonePhysicsImpostor=i,St.cloneThinInstances=s,o.clone(this.name+"."+o.name,St)):o.clone&&o.clone(this.name+"."+o.name,this)}}if(e.morphTargetManager&&(this.morphTargetManager=e.morphTargetManager),zu(n.getPhysicsEngine)){const l=n.getPhysicsEngine();if(i&&l)if(l.getPluginVersion()===1){const r=l.getImpostorForPhysicsObject(e);r&&(this.physicsImpostor=r.clone(this))}else l.getPluginVersion()===2&&e.physicsBody&&e.physicsBody.clone(this)}for(let l=0;l<n.particleSystems.length;l++){const r=n.particleSystems[l];r.emitter===e&&r.clone(r.name,this)}if(this.skeleton=e.skeleton,s&&(e._thinInstanceDataStorage.matrixData?(this.thinInstanceSetBuffer("matrix",new Float32Array(e._thinInstanceDataStorage.matrixData),16,!e._thinInstanceDataStorage.matrixBuffer.isUpdatable()),this._thinInstanceDataStorage.matrixBufferSize=e._thinInstanceDataStorage.matrixBufferSize,this._thinInstanceDataStorage.instancesCount=e._thinInstanceDataStorage.instancesCount):this._thinInstanceDataStorage.matrixBufferSize=e._thinInstanceDataStorage.matrixBufferSize,e._userThinInstanceBuffersStorage)){const l=e._userThinInstanceBuffersStorage;for(const r in l.data)this.thinInstanceSetBuffer(r,new Float32Array(l.data[r]),l.strides[r],!l.vertexBuffers?.[r]?.isUpdatable()),this._userThinInstanceBuffersStorage.sizes[r]=l.sizes[r]}this.refreshBoundingInfo(!0,!0),this.computeWorldMatrix(!0)}constructor(e,t=null,i=null,s=null,n,l=!0){super(e,t),this._internalMeshDataInfo=new ld,this.delayLoadState=0,this.instances=[],this._creationDataStorage=null,this._geometry=null,this._thinInstanceDataStorage=new od,this._shouldGenerateFlatShading=!1,this._originalBuilderSideOrientation=K.DEFAULTSIDE,this.ignoreCameraMaxZ=!1,t=this.getScene(),this._instanceDataStorage=new ad,this._instanceDataStorage.engine=t.getEngine(),this._instanceDataStorage.useMonoDataStorageRenderPass=!this._instanceDataStorage.engine.isWebGPU,this._instanceDataStorage.useMonoDataStorageRenderPass&&(this._instanceDataStorage.dataStorageRenderPass=new sc),this._scene.useRightHandedSystem?this.sideOrientation=0:this.sideOrientation=1,this._onBeforeDraw=(c,f,u)=>{c&&u&&(this._uniformBuffer?this.transferToEffect(f):u.bindOnlyWorldMatrix(f))};let r,o=!1;if(i&&i._addToSceneRootNodes===void 0){const c=i;r=c.parent??null,s=c.source??null,n=c.doNotCloneChildren??!1,l=c.clonePhysicsImpostor??!0,o=c.cloneThinInstances??!1}else r=i;s&&this._copySource(s,n,l,o),r!==null&&(this.parent=r),this._instanceDataStorage.hardwareInstancedRendering=this.getEngine().getCaps().instancedArrays,this._internalMeshDataInfo._onMeshReadyObserverAdded=c=>{c.unregisterOnNextCall=!0,this.isReady(!0)?this.onMeshReadyObservable.notifyObservers(this):this._internalMeshDataInfo._checkReadinessObserver||(this._internalMeshDataInfo._checkReadinessObserver=this._scene.onBeforeRenderObservable.add(()=>{this.isReady(!0)&&(this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver),this._internalMeshDataInfo._checkReadinessObserver=null,this.onMeshReadyObservable.notifyObservers(this))}))},this.onMeshReadyObservable=new ue(this._internalMeshDataInfo._onMeshReadyObserverAdded),s&&s.onClonedObservable.notifyObservers(this)}instantiateHierarchy(e=null,t,i){const s=this.getTotalVertices()===0||t&&t.doNotInstantiate&&(t.doNotInstantiate===!0||t.doNotInstantiate(this))?this.clone("Clone of "+(this.name||this.id),e||this.parent,!0):this.createInstance("instance of "+(this.name||this.id));s.parent=e||this.parent,s.position=this.position.clone(),s.scaling=this.scaling.clone(),this.rotationQuaternion?s.rotationQuaternion=this.rotationQuaternion.clone():s.rotation=this.rotation.clone(),i&&i(this,s);for(const n of this.getChildTransformNodes(!0))n.getClassName()==="InstancedMesh"&&s.getClassName()==="Mesh"&&n.sourceMesh===this?n.instantiateHierarchy(s,{doNotInstantiate:t&&t.doNotInstantiate||!1,newSourcedMesh:s},i):n.instantiateHierarchy(s,t,i);return s}getClassName(){return"Mesh"}get _isMesh(){return!0}toString(e){let t=super.toString(e);if(t+=", n vertices: "+this.getTotalVertices(),t+=", parent: "+(this._waitingParentId?this._waitingParentId:this.parent?this.parent.name:"NONE"),this.animations)for(let i=0;i<this.animations.length;i++)t+=", animation[0]: "+this.animations[i].toString(e);if(e)if(this._geometry){const i=this.getIndices(),s=this.getVerticesData(A.PositionKind);s&&i&&(t+=", flat shading: "+(s.length/3===i.length?"YES":"NO"))}else t+=", flat shading: UNKNOWN";return t}_unBindEffect(){super._unBindEffect();for(const e of this.instances)e._unBindEffect()}get hasLODLevels(){return this._internalMeshDataInfo._LODLevels.length>0}getLODLevels(){return this._internalMeshDataInfo._LODLevels}_sortLODLevels(){const e=this._internalMeshDataInfo._useLODScreenCoverage?-1:1;this._internalMeshDataInfo._LODLevels.sort((t,i)=>t.distanceOrScreenCoverage<i.distanceOrScreenCoverage?e:t.distanceOrScreenCoverage>i.distanceOrScreenCoverage?-e:0)}addLODLevel(e,t){if(t&&t._masterMesh)return se.Warn("You cannot use a mesh as LOD level twice"),this;const i=new rd(e,t);return this._internalMeshDataInfo._LODLevels.push(i),t&&(t._masterMesh=this),this._sortLODLevels(),this}getLODLevelAtDistance(e){const t=this._internalMeshDataInfo;for(let i=0;i<t._LODLevels.length;i++){const s=t._LODLevels[i];if(s.distanceOrScreenCoverage===e)return s.mesh}return null}removeLODLevel(e){const t=this._internalMeshDataInfo;for(let i=0;i<t._LODLevels.length;i++)t._LODLevels[i].mesh===e&&(t._LODLevels.splice(i,1),e&&(e._masterMesh=null));return this._sortLODLevels(),this}getLOD(e,t){const i=this._internalMeshDataInfo;if(!i._LODLevels||i._LODLevels.length===0)return this;const s=t||this.getBoundingInfo().boundingSphere,n=e.mode===Zi.ORTHOGRAPHIC_CAMERA?e.minZ:s.centerWorld.subtract(e.globalPosition).length();let l=n,r=1;if(i._useLODScreenCoverage){const o=e.screenArea;let c=s.radiusWorld*e.minZ/n;c=c*c*Math.PI,l=c/o,r=-1}if(r*i._LODLevels[i._LODLevels.length-1].distanceOrScreenCoverage>r*l)return this.onLODLevelSelection&&this.onLODLevelSelection(l,this,this),this;for(let o=0;o<i._LODLevels.length;o++){const c=i._LODLevels[o];if(r*c.distanceOrScreenCoverage<r*l){if(c.mesh){if(c.mesh.delayLoadState===4)return c.mesh._checkDelayState(),this;if(c.mesh.delayLoadState===2)return this;c.mesh._preActivate(),c.mesh._updateSubMeshesBoundingInfo(this.worldMatrixFromCache)}return this.onLODLevelSelection&&this.onLODLevelSelection(l,this,c.mesh),c.mesh}}return this.onLODLevelSelection&&this.onLODLevelSelection(l,this,this),this}get geometry(){return this._geometry}getTotalVertices(){return this._geometry===null||this._geometry===void 0?0:this._geometry.getTotalVertices()}getVerticesData(e,t,i,s){if(!this._geometry)return null;let n=s?void 0:this._userInstancedBuffersStorage?.vertexBuffers[e]?.getFloatData(this.instances.length+1,i||t&&this._geometry.meshes.length!==1);return n||(n=this._geometry.getVerticesData(e,t,i)),n}copyVerticesData(e,t){this._geometry&&this._geometry.copyVerticesData(e,t)}getVertexBuffer(e,t){return this._geometry?(t?void 0:this._userInstancedBuffersStorage?.vertexBuffers[e])??this._geometry.getVertexBuffer(e):null}isVerticesDataPresent(e,t){return this._geometry?!t&&this._userInstancedBuffersStorage?.vertexBuffers[e]!==void 0||this._geometry.isVerticesDataPresent(e):this._delayInfo?this._delayInfo.indexOf(e)!==-1:!1}isVertexBufferUpdatable(e,t){if(!this._geometry)return this._delayInfo?this._delayInfo.indexOf(e)!==-1:!1;if(!t){const i=this._userInstancedBuffersStorage?.vertexBuffers[e];if(i)return i.isUpdatable()}return this._geometry.isVertexBufferUpdatable(e)}getVerticesDataKinds(e){if(!this._geometry){const i=[];if(this._delayInfo)for(const s of this._delayInfo)i.push(s);return i}const t=this._geometry.getVerticesDataKinds();if(!e&&this._userInstancedBuffersStorage)for(const i in this._userInstancedBuffersStorage.vertexBuffers)t.indexOf(i)===-1&&t.push(i);return t}getTotalIndices(){return this._geometry?this._geometry.getTotalIndices():0}getIndices(e,t){return this._geometry?this._geometry.getIndices(e,t):[]}get isBlocked(){return this._masterMesh!==null&&this._masterMesh!==void 0}isReady(e=!1,t=!1){if(this.delayLoadState===2||!super.isReady(e))return!1;if(!this.subMeshes||this.subMeshes.length===0||!e)return!0;const i=this.getEngine(),s=this.getScene(),n=t||i.getCaps().instancedArrays&&(this.instances.length>0||this.hasThinInstances);this.computeWorldMatrix();const l=this.material||s.defaultMaterial;if(l){if(l._storeEffectOnSubMeshes)for(const o of this.subMeshes){const c=o.getMaterial();if(c){if(c._storeEffectOnSubMeshes){if(!c.isReadyForSubMesh(this,o,n))return!1}else if(!c.isReady(this,n))return!1}}else if(!l.isReady(this,n))return!1}const r=i.currentRenderPassId;for(const o of this.lightSources){const c=o.getShadowGenerators();if(!c)continue;const f=c.values();for(let u=f.next();u.done!==!0;u=f.next()){const d=u.value;if(d&&(!d.getShadowMap()?.renderList||d.getShadowMap()?.renderList&&d.getShadowMap()?.renderList?.indexOf(this)!==-1)){const g=d.getShadowMap().renderPassIds??[i.currentRenderPassId];for(let E=0;E<g.length;++E){i.currentRenderPassId=g[E];for(const m of this.subMeshes)if(!d.isReady(m,n,m.getMaterial()?.needAlphaBlendingForMesh(this)??!1))return i.currentRenderPassId=r,!1}i.currentRenderPassId=r}}}for(const o of this._internalMeshDataInfo._LODLevels)if(o.mesh&&!o.mesh.isReady(n))return!1;return!0}get areNormalsFrozen(){return this._internalMeshDataInfo._areNormalsFrozen}freezeNormals(){return this._internalMeshDataInfo._areNormalsFrozen=!0,this}unfreezeNormals(){return this._internalMeshDataInfo._areNormalsFrozen=!1,this}set overridenInstanceCount(e){this._instanceDataStorage.overridenInstanceCount=e}_getInstanceDataStorage(){if(this._instanceDataStorage.useMonoDataStorageRenderPass)return this._instanceDataStorage.dataStorageRenderPass;const e=this._instanceDataStorage.engine.currentRenderPassId;let t=this._instanceDataStorage.renderPasses[e];return t||(t=new sc,this._instanceDataStorage.renderPasses[e]=t),t}_preActivate(){const e=this._internalMeshDataInfo,t=this.getScene().getRenderId();return e._preActivateId===t?this:(e._preActivateId=t,this._instanceDataStorage.useMonoDataStorageRenderPass?this._instanceDataStorage.dataStorageRenderPass.visibleInstances=null:this._getInstanceDataStorage().visibleInstances=null,this)}_preActivateForIntermediateRendering(e){const t=this._instanceDataStorage.useMonoDataStorageRenderPass?this._instanceDataStorage.dataStorageRenderPass:this._getInstanceDataStorage();return t.visibleInstances&&(t.visibleInstances.intermediateDefaultRenderId=e),this}_registerInstanceForRenderId(e,t){const i=this._instanceDataStorage.useMonoDataStorageRenderPass?this._instanceDataStorage.dataStorageRenderPass:this._getInstanceDataStorage();i.visibleInstances||(i.visibleInstances={defaultRenderId:t,selfDefaultRenderId:this._renderId,intermediateDefaultRenderId:-1}),i.visibleInstances[t]||(i.previousRenderId!==void 0&&(!this._instanceDataStorage.useMonoDataStorageRenderPass||this._instanceDataStorage.isFrozen)&&delete i.visibleInstances[i.previousRenderId],i.previousRenderId=t,i.visibleInstances[t]=new Array);const s=i.visibleInstances[t];return(this._scene._frameGraphFreezeRenderId!==t||s.indexOf(e)===-1)&&s.push(e),this}_afterComputeWorldMatrix(){super._afterComputeWorldMatrix(),this.hasThinInstances&&(this.doNotSyncBoundingInfo||this.thinInstanceRefreshBoundingInfo(!1))}_postActivate(){this.edgesShareWithInstances&&this.edgesRenderer&&this.edgesRenderer.isEnabled&&this._renderingGroup&&(this._renderingGroup._edgesRenderers.pushNoDuplicate(this.edgesRenderer),this.edgesRenderer.customInstances.push(this.getWorldMatrix()))}refreshBoundingInfo(e=!1,t=!1){if(this.hasBoundingInfo&&this.getBoundingInfo().isLocked)return this;let i;typeof e=="object"?i=e:i={applySkeleton:e,applyMorph:t};const s=this.geometry?this.geometry.boundingBias:null;return this._refreshBoundingInfo(this._getData(i,null,A.PositionKind),s),this}_createGlobalSubMesh(e){const t=this.getTotalVertices();if(!t||!this.getIndices())return null;if(this.subMeshes&&this.subMeshes.length>0){const i=this.getIndices();if(!i)return null;const s=i.length;let n=!1;if(e)n=!0;else for(const l of this.subMeshes){if(l.indexStart+l.indexCount>s){n=!0;break}if(l.verticesStart+l.verticesCount>t){n=!0;break}}if(!n)return this.subMeshes[0]}return this.releaseSubMeshes(),new Pt(0,0,t,0,this.getTotalIndices()||(this.isUnIndexed?t:0),this)}subdivide(e){if(e<1)return;const t=this.getTotalIndices();let i=t/e|0,s=0;for(;i%3!==0;)i++;this.releaseSubMeshes();for(let n=0;n<e&&!(s>=t);n++)Pt.CreateFromIndices(0,s,s+i>=t?t-s:i,this,void 0,!1),s+=i;this.refreshBoundingInfo(),this.synchronizeInstances()}setVerticesData(e,t,i=!1,s){if(this._geometry)this._geometry.setVerticesData(e,t,i,s);else{const n=new Xe;n.set(t,e);const l=this.getScene();new ze(ze.RandomId(),l,n,i,this)}return this}removeVerticesData(e){this._geometry&&this._geometry.removeVerticesData(e)}markVerticesDataAsUpdatable(e,t=!0){const i=this.getVertexBuffer(e);!i||i.isUpdatable()===t||this.setVerticesData(e,this.getVerticesData(e),t)}setVerticesBuffer(e,t=!0,i=null){return this._geometry||(this._geometry=ze.CreateGeometryForMesh(this)),this._geometry.setVerticesBuffer(e,i,t),this}updateVerticesData(e,t,i,s){return this._geometry?(s?(this.makeGeometryUnique(),this.updateVerticesData(e,t,i,!1)):this._geometry.updateVerticesData(e,t,i),this):this}updateMeshPositions(e,t=!0){const i=this.getVerticesData(A.PositionKind);if(!i)return this;if(e(i),this.updateVerticesData(A.PositionKind,i,!1,!1),t){const s=this.getIndices(),n=this.getVerticesData(A.NormalKind);if(!n)return this;Xe.ComputeNormals(i,s,n),this.updateVerticesData(A.NormalKind,n,!1,!1)}return this}makeGeometryUnique(){if(!this._geometry)return this;if(this._geometry.meshes.length===1)return this;const e=this._geometry,t=this._geometry.copy(ze.RandomId());return e.releaseForMesh(this,!0),t.applyToMesh(this),this}setIndexBuffer(e,t,i,s=null){let n=this._geometry;n||(n=new ze(ze.RandomId(),this.getScene(),void 0,void 0,this)),n.setIndexBuffer(e,t,i,s)}setIndices(e,t=null,i=!1,s=!1){if(this._geometry)this._geometry.setIndices(e,t,i,s);else{const n=new Xe;n.indices=e;const l=this.getScene();new ze(ze.RandomId(),l,n,i,this,t)}return this}updateIndices(e,t,i=!1){return this._geometry?(this._geometry.updateIndices(e,t,i),this):this}toLeftHanded(){return this._geometry?(this._geometry.toLeftHanded(),this):this}_bind(e,t,i,s=!0){if(!this._geometry)return this;const n=this.getScene().getEngine();let l;if(this._unIndexed)this._getRenderingFillMode(i)===de.WireFrameFillMode?l=e._getLinesIndexBuffer(this.getIndices(),n):l=null;else switch(this._getRenderingFillMode(i)){case de.PointFillMode:l=null;break;case de.WireFrameFillMode:l=e._getLinesIndexBuffer(this.getIndices(),n);break;default:case de.TriangleFillMode:l=this._geometry.getIndexBuffer();break}return this._bindDirect(t,l,s)}_bindDirect(e,t,i=!0){if(!this._geometry)return this;if(this.morphTargetManager&&this.morphTargetManager.isUsingTextureForTargets&&this.morphTargetManager._bind(e),!i||!this._userInstancedBuffersStorage||this.hasThinInstances)this._geometry._bind(e,t);else{if(!this._instanceDataStorage.useMonoDataStorageRenderPass&&this._userInstancedBuffersStorage.renderPasses&&this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId]){const s=this._userInstancedBuffersStorage.renderPasses[this._instanceDataStorage.engine.currentRenderPassId];for(const n in s)this._userInstancedBuffersStorage.vertexBuffers[n]=s[n]}this._geometry._bind(e,t,this._userInstancedBuffersStorage.vertexBuffers,this._userInstancedBuffersStorage.vertexArrayObjects)}return this}_draw(e,t,i){if(!this._geometry||!this._geometry.getVertexBuffers()||!this._unIndexed&&!this._geometry.getIndexBuffer())return this;const n=this.getScene().getEngine();if(this._internalMeshDataInfo._onBeforeDrawObservable){const o=n._pipelineWaitOwner;n._pipelineWaitOwner=null;try{this._internalMeshDataInfo._onBeforeDrawObservable.notifyObservers(this)}finally{n._pipelineWaitOwner=o}}const l=n._currentMaterialContext,r=l&&l.useVertexPulling;return this._unIndexed&&t!==de.WireFrameFillMode||t==de.PointFillMode?n.drawArraysType(t,e.verticesStart,e.verticesCount,this.forcedInstanceCount||i):t==de.WireFrameFillMode?n.drawElementsType(t,0,e._linesIndexCount,this.forcedInstanceCount||i):r?n.drawArraysType(t,e.indexStart,e.indexCount,this.forcedInstanceCount||i):n.drawElementsType(t,e.indexStart,e.indexCount,this.forcedInstanceCount||i),this}registerBeforeRender(e){return this.onBeforeRenderObservable.add(e),this}unregisterBeforeRender(e){return this.onBeforeRenderObservable.removeCallback(e),this}registerAfterRender(e){return this.onAfterRenderObservable.add(e),this}unregisterAfterRender(e){return this.onAfterRenderObservable.removeCallback(e),this}_getInstancesRenderList(e,t=!1){const i=this._instanceDataStorage.useMonoDataStorageRenderPass?this._instanceDataStorage.dataStorageRenderPass:this._getInstanceDataStorage();if(this._instanceDataStorage.isFrozen){if(t)return i.batchCacheReplacementModeInFrozenMode.hardwareInstancedRendering[e]=!1,i.batchCacheReplacementModeInFrozenMode.renderSelf[e]=!0,i.batchCacheReplacementModeInFrozenMode;if(i.previousBatch)return i.previousBatch}const s=this.getScene(),n=s._isInIntermediateRendering(),l=n?this._internalAbstractMeshDataInfo._onlyForInstancesIntermediate:this._internalAbstractMeshDataInfo._onlyForInstances,r=i.batchCache;if(r.mustReturn=!1,r.renderSelf[e]=t||!l&&this.isEnabled()&&this.isVisible,r.visibleInstances[e]=null,i.visibleInstances&&!t){const o=i.visibleInstances,c=s.getRenderId(),f=n?o.intermediateDefaultRenderId:o.defaultRenderId;r.visibleInstances[e]=o[c],!r.visibleInstances[e]&&f&&(r.visibleInstances[e]=o[f])}return r.hardwareInstancedRendering[e]=!t&&this._instanceDataStorage.hardwareInstancedRendering&&r.visibleInstances[e]!==null&&r.visibleInstances[e]!==void 0,i.previousBatch=r,r}_updateInstancedBuffers(e,t,i,s,n,l){const r=t.visibleInstances[e._id],o=r?r.length:0,c=t.parent,f=this._instanceDataStorage;let u=c.instancesBuffer,d=c.instancesPreviousBuffer,_=0,g=0;const E=t.renderSelf[e._id],m=this._scene.floatingOriginOffset,S=!u||i!==c.instancesBufferSize||this._scene.needsPreviousWorldMatrices&&!c.instancesPreviousBuffer;if(!this._instanceDataStorage.manualUpdate&&(!f.isFrozen||S)){const C=this.getWorldMatrix();if(E){this._scene.needsPreviousWorldMatrices&&(f.masterMeshPreviousWorldMatrix?(f.masterMeshPreviousWorldMatrix.copyToArray(c.instancesPreviousData,_),f.masterMeshPreviousWorldMatrix.copyFrom(C)):(f.masterMeshPreviousWorldMatrix=C.clone(),f.masterMeshPreviousWorldMatrix.copyToArray(c.instancesPreviousData,_))),C.copyToArray(c.instancesData,_);const p=C.asArray();c.instancesData[_+12]=p[12]-m.x,c.instancesData[_+13]=p[13]-m.y,c.instancesData[_+14]=p[14]-m.z,_+=16,g++}if(r){if(K.INSTANCEDMESH_SORT_TRANSPARENT&&this._scene.activeCamera&&e.getMaterial()?.needAlphaBlendingForMesh(e.getRenderingMesh())){const p=this._scene.activeCamera.globalPosition;for(let M=0;M<r.length;M++){const R=r[M];R._distanceToCamera=G.Distance(R.getBoundingInfo().boundingSphere.centerWorld,p)}r.sort((M,R)=>M._distanceToCamera>R._distanceToCamera?-1:M._distanceToCamera<R._distanceToCamera?1:0)}for(let p=0;p<r.length;p++){const M=r[p],R=M.getWorldMatrix();R.copyToArray(c.instancesData,_),this._scene.needsPreviousWorldMatrices&&(M._previousWorldMatrix?(M._previousWorldMatrix.copyToArray(c.instancesPreviousData,_),M._previousWorldMatrix.copyFrom(R)):(M._previousWorldMatrix=R.clone(),M._previousWorldMatrix.copyToArray(c.instancesPreviousData,_)));const b=R.asArray();c.instancesData[_+12]=b[12]-m.x,c.instancesData[_+13]=b[13]-m.y,c.instancesData[_+14]=b[14]-m.z,_+=16,g++}}}else g=(E?1:0)+o;if(S){u&&u.dispose(),d&&d.dispose(),u=new _s(s,c.instancesData,!0,16,!1,!0),c.instancesBuffer=u,this._userInstancedBuffersStorage||(this._userInstancedBuffersStorage={data:{},vertexBuffers:{},strides:{},sizes:{},vertexArrayObjects:this.getEngine().getCaps().vertexArrayObject?{}:void 0});let C;if(this._instanceDataStorage.useMonoDataStorageRenderPass)C=this._userInstancedBuffersStorage.vertexBuffers;else{this._userInstancedBuffersStorage.renderPasses||(this._userInstancedBuffersStorage.renderPasses={});const p=this._instanceDataStorage.engine.currentRenderPassId;C=this._userInstancedBuffersStorage.renderPasses[p],C||(this._userInstancedBuffersStorage.renderPasses[p]=C={})}C.world0=u.createVertexBuffer("world0",0,4),C.world1=u.createVertexBuffer("world1",4,4),C.world2=u.createVertexBuffer("world2",8,4),C.world3=u.createVertexBuffer("world3",12,4),this._scene.needsPreviousWorldMatrices&&(d=new _s(s,c.instancesPreviousData,!0,16,!1,!0),c.instancesPreviousBuffer=d,C.previousWorld0=d.createVertexBuffer("previousWorld0",0,4),C.previousWorld1=d.createVertexBuffer("previousWorld1",4,4),C.previousWorld2=d.createVertexBuffer("previousWorld2",8,4),C.previousWorld3=d.createVertexBuffer("previousWorld3",12,4)),this._invalidateInstanceVertexArrayObject(),this._invalidateVertexBufferBindings()}else(!this._instanceDataStorage.isFrozen||this._instanceDataStorage.forceMatrixUpdates)&&(u.updateDirectly(c.instancesData,0,g),this._scene.needsPreviousWorldMatrices&&(!this._instanceDataStorage.manualUpdate||this._instanceDataStorage.previousManualUpdate)&&d.updateDirectly(c.instancesPreviousData,0,g));this._processInstancedBuffers(r,E),l&&n!==void 0&&(this.getScene()._activeIndices.addCount(e.indexCount*g,!1),s._currentDrawContext&&(s._currentDrawContext.useInstancing=!0),this._bind(e,l,n),this._draw(e,n,g)),this._scene.needsPreviousWorldMatrices&&!S&&this._instanceDataStorage.manualUpdate&&(!this._instanceDataStorage.isFrozen||this._instanceDataStorage.forceMatrixUpdates)&&!this._instanceDataStorage.previousManualUpdate&&d.updateDirectly(c.instancesData,0,g)}_renderWithInstances(e,t,i,s,n){const l=i.visibleInstances[e._id],r=l?l.length:0,o=i.parent,c=o.instancesBufferSize,u=(r+1)*16*4;for(;o.instancesBufferSize<u;)o.instancesBufferSize*=2;return(!o.instancesData||c!=o.instancesBufferSize)&&(o.instancesData=new Float32Array(o.instancesBufferSize/4)),(this._scene.needsPreviousWorldMatrices&&!o.instancesPreviousData||c!=o.instancesBufferSize)&&(o.instancesPreviousData=new Float32Array(o.instancesBufferSize/4)),this._updateInstancedBuffers(e,i,c,n,t,s),n.unbindInstanceAttributes(),this}_renderWithThinInstances(e,t,i,s){const n=this._thinInstanceDataStorage?.instancesCount??0;this.getScene()._activeIndices.addCount(e.indexCount*n,!1),s._currentDrawContext&&(s._currentDrawContext.useInstancing=!0),this._bind(e,i,t),this._draw(e,t,n),this._scene.needsPreviousWorldMatrices&&!this._thinInstanceDataStorage.previousMatrixData&&this._thinInstanceDataStorage.matrixData&&(this._thinInstanceDataStorage.previousMatrixBuffer?this._thinInstanceDataStorage.previousMatrixBuffer.updateDirectly(this._thinInstanceDataStorage.matrixData,0,n):this._thinInstanceDataStorage.previousMatrixBuffer=this._thinInstanceCreateMatrixBuffer("previousWorld",this._thinInstanceDataStorage.matrixData,!1)),s.unbindInstanceAttributes()}_processInstancedBuffers(e,t){}_processRendering(e,t,i,s,n,l,r,o){const c=this.getScene(),f=c.getEngine();s=this._getRenderingFillMode(s);const u=t._indirectDrawBuffers?.get(f.currentRenderPassId);f._currentDrawContext?._setExternalIndirectDraw?.(u?.buffer??null,u?.byteOffset??0);const d=f._pipelineWaitOwner,_=t.getMesh()._internalAbstractMeshDataInfo;f._pipelineWaitOwner=_._pipelineWaitOwner??_;try{if(l&&t.getRenderingMesh().hasThinInstances)return this._renderWithThinInstances(t,s,i,f),this;if(l)this._renderWithInstances(t,s,n,i,f);else{f._currentDrawContext&&(f._currentDrawContext.useInstancing=!1);let g=0;n.renderSelf[t._id]&&(r&&r(!1,e.getWorldMatrix(),o),g++,this._draw(t,s,this._instanceDataStorage.overridenInstanceCount));const E=n.visibleInstances[t._id];if(E){const m=E.length;g+=m;for(let S=0;S<m;S++){const p=E[S].getWorldMatrix();r&&r(!0,p,o),this._draw(t,s)}}c._activeIndices.addCount(t.indexCount*g,!1)}}finally{f._pipelineWaitOwner=d}return this}_disposeInstanceDataStorageRenderPass(e,t=!1){e?.instancesBuffer&&(t&&e.instancesBuffer.dispose(),e.instancesBuffer=null),e?.instancesPreviousBuffer&&(t&&e.instancesPreviousBuffer.dispose(),e.instancesPreviousBuffer=null)}_rebuild(e=!1){for(const t in this._instanceDataStorage.renderPasses){const i=this._instanceDataStorage.renderPasses[t];this._disposeInstanceDataStorageRenderPass(i,e)}if(this._disposeInstanceDataStorageRenderPass(this._instanceDataStorage.dataStorageRenderPass,e),this._userInstancedBuffersStorage){for(const t in this._userInstancedBuffersStorage.vertexBuffers){const i=this._userInstancedBuffersStorage.vertexBuffers[t];i&&(e&&i.dispose(),this._userInstancedBuffersStorage.vertexBuffers[t]=null)}this._userInstancedBuffersStorage.vertexArrayObjects&&(this._userInstancedBuffersStorage.vertexArrayObjects={})}this._internalMeshDataInfo._effectiveMaterial=null,super._rebuild(e)}_releaseRenderPassId(e){const t=this._instanceDataStorage.renderPasses[e];if(t&&(this._disposeInstanceDataStorageRenderPass(t,!0),delete this._instanceDataStorage.renderPasses[e]),this._userInstancedBuffersStorage?.renderPasses){const i=this._userInstancedBuffersStorage.renderPasses[e];if(i)for(const s in i)i[s]?.dispose();delete this._userInstancedBuffersStorage.renderPasses[e]}}_freeze(){if(this.subMeshes){for(let e=0;e<this.subMeshes.length;e++)this._getInstancesRenderList(e);this._internalMeshDataInfo._effectiveMaterial=null,this._instanceDataStorage.isFrozen=!0}}_unFreeze(){this._instanceDataStorage.isFrozen=!1;for(const e in this._instanceDataStorage.renderPasses){const t=this._instanceDataStorage.renderPasses[e];t.previousBatch=null}this._instanceDataStorage.dataStorageRenderPass&&(this._instanceDataStorage.dataStorageRenderPass.previousBatch=null)}renderWithRenderPassId(e,t,i,s,n=!0){const l=this._scene.getEngine(),r=l.currentRenderPassId;if(e!==void 0&&(l.currentRenderPassId=e),s)(!n||n&&s.isInFrustum(this._scene._frustumPlanes))&&this.render(s,!!t,i);else for(let o=0;o<this.subMeshes.length;o++){const c=this.subMeshes[o];(!n||n&&c.isInFrustum(this._scene._frustumPlanes))&&this.render(c,!!t,i)}return e!==void 0&&(l.currentRenderPassId=r),this}directRender(){if(!this.subMeshes)return this;for(const e of this.subMeshes)this.render(e,!1);return this}_hasDrawObservers(){return!!this._internalMeshDataInfo._onBeforeDrawObservable?.hasObservers()}_canRecordDraw(e,t,i){const s=e.materialDefines;return!(!e.getMaterial()?._canReplayRecordedDraw()||s?.PREPASS_VELOCITY||s?.PREPASS_VELOCITY_LINEAR||i||t.hardwareInstancedRendering[e._id]||!this._canRecordThinInstances()||this._userInstancedBuffersStorage||this.skeleton||this.morphTargetManager||this.bakedVertexAnimationManager||this.ignoreCameraMaxZ||(this.occlusionType??le.OCCLUSION_TYPE_NONE)!==le.OCCLUSION_TYPE_NONE||this._runsCodeOnDraw()||this.renderOutline||this.renderOverlay)}_runsCodeOnDraw(){const e=this._internalMeshDataInfo;return!!e._onBeforeRenderObservable?.hasObservers()||!!e._onBeforeBindObservable?.hasObservers()||!!e._onBetweenPassObservable?.hasObservers()||!!e._onAfterRenderObservable?.hasObservers()||this._hasDrawObservers()}_getUnchangedRecordedDraw(e){const t=e._drawWrapper;return this._isRecordedDrawUnchanged(t,e,e.getMaterial(),this,!0)?t:null}_canRecordThinInstances(){return!this.hasThinInstances||!this._scene.needsPreviousWorldMatrices||!!this._thinInstanceDataStorage.previousMatrixData}_isRecordedDrawUnchanged(e,t,i,s,n,l=null,r=0){const o=e._recordedVertexBuffers,c=e._recordedLights;if(!o||!c||t.materialDefines?.isDirty||e._recordedMaterial!==i||e._recordedMaterialVersion!==i._drawCacheVersion||e._recordedTexturesVersion!==i._getTexturesVersion()||e._recordedWorldFlag!==s.getWorldMatrix().updateFlag||e._recordedVisibility!==s.visibility||e._recordedStart!==t.indexStart||e._recordedCount!==t.indexCount||e._recordedVerticesStart!==t.verticesStart||e._recordedVerticesCount!==t.verticesCount||e._recordedMaterialState!==i._getPipelineStateKey()||e._recordedZOffset!==i.zOffset||e._recordedZOffsetUnits!==i.zOffsetUnits||e._recordedOrientation!==i._getEffectiveOrientation(this)||e._recordedFillMode!==this._getRenderingFillMode(i.fillMode)||e._recordedDomainState!==this._getConfiguredState(r)||e._recordedIndexBuffer!==this._getDrawnIndexBuffer()||e._recordedInstances!==this._getDrawnInstanceCount()||e._recordedSceneUbo!==this.getScene().getSceneUniformBuffer()||!this._areSharedBuffersFirst(s,n))return!1;const f=this.getScene().getEngine(),u=i._getRecordedDrawReference(e.effect,l);if(!u||!f._hasInheritedState(e)||!f._hasSameDrawValues(e,u))return!1;const d=this._geometry?.getVertexBuffers();let _=0;for(const g in d){if(!K._IsRecordedVertexBuffer(o,_,d[g]))return!1;_+=5}if(this.hasThinInstances){const g=this._thinInstanceDataStorage;if(o[_++]!==g.matrixBuffer||o[_++]!==g.previousMatrixBuffer)return!1;const E=this._userThinInstanceBuffersStorage?.vertexBuffers;for(const m in E){if(!K._IsRecordedVertexBuffer(o,_,E[m]))return!1;_+=5}}if(_!==o.length)return!1;if(n){const g=this.getScene(),E=g.getRenderId();_=0;for(const m of s.lightSources){const S=m.getShadowGenerator(g.activeCamera)??m.getShadowGenerator();if(m._renderId!==E||c[_++]!==(S?.getShadowMap()?.getInternalTexture()??null)||c[_++]!==(S?._getReceiversUniformBuffer?.()??null))return!1}return _===c.length}return!0}_areSharedBuffersFirst(e,t){const i=this.getScene();if(i.floatingOriginMode||!i.getSceneUniformBuffer()._isFirstBufferBound()||!e.getMeshUniformBuffer()._isFirstBufferBound())return!1;if(t){for(const s of e.lightSources)if(!s._uniformBuffer._isFirstBufferBound())return!1}return!0}_getConfiguredState(e){return e+8*Ht._GetRecordedDrawState(this.getScene().getEngine().currentRenderPassId,this)}_getDrawnIndexBuffer(){return this._unIndexed?null:this._geometry?.getIndexBuffer()??null}_getDrawnInstanceCount(){return this.forcedInstanceCount||(this.hasThinInstances?this._thinInstanceDataStorage.instancesCount:this._instanceDataStorage.overridenInstanceCount)||0}static _RecordVertexBuffer(e,t){e.push(t,t?.effectiveBuffer??null,t?.effectiveByteOffset??0,t?.effectiveByteStride??0,t?.hashCode??0)}static _IsRecordedVertexBuffer(e,t,i){return e[t]===i&&e[t+1]===(i?.effectiveBuffer??null)&&e[t+2]===(i?.effectiveByteOffset??0)&&e[t+3]===(i?.effectiveByteStride??0)&&e[t+4]===(i?.hashCode??0)}_keepRecordedDraw(e,t,i,s,n,l=null,r=0){const o=this.getScene(),c=o.getEngine()._canKeepRecordedDraw(e)&&this._areSharedBuffersFirst(s,n);if(i._keepRecordedDrawReference(e.effect,c?e:null,l),!c){e._recordedMaterial=null;return}e._recordedMaterial=i,e._recordedMaterialVersion=i._drawCacheVersion,e._recordedTexturesVersion=i._getTexturesVersion(),e._recordedWorldFlag=s.getWorldMatrix().updateFlag,e._recordedVisibility=s.visibility,e._recordedStart=t.indexStart,e._recordedCount=t.indexCount,e._recordedVerticesStart=t.verticesStart,e._recordedVerticesCount=t.verticesCount,e._recordedMaterialState=i._getPipelineStateKey(),e._recordedZOffset=i.zOffset,e._recordedZOffsetUnits=i.zOffsetUnits,e._recordedOrientation=i._getEffectiveOrientation(this),e._recordedFillMode=this._getRenderingFillMode(i.fillMode),e._recordedDomainState=this._getConfiguredState(r),e._recordedIndexBuffer=this._getDrawnIndexBuffer(),e._recordedSceneUbo=o.getSceneUniformBuffer();const f=e._recordedVertexBuffers??(e._recordedVertexBuffers=[]);f.length=0;const u=this._geometry?.getVertexBuffers();for(const _ in u)K._RecordVertexBuffer(f,u[_]);if(this.hasThinInstances){const _=this._thinInstanceDataStorage;f.push(_.matrixBuffer,_.previousMatrixBuffer);const g=this._userThinInstanceBuffersStorage?.vertexBuffers;for(const E in g)K._RecordVertexBuffer(f,g[E])}e._recordedInstances=this._getDrawnInstanceCount();const d=e._recordedLights??(e._recordedLights=[]);if(d.length=0,n)for(const _ of s.lightSources){const g=_.getShadowGenerator(o.activeCamera)??_.getShadowGenerator();d.push(g?.getShadowMap()?.getInternalTexture()??null,g?._getReceiversUniformBuffer?.()??null)}}_setAlphaModes(e,t){if(t.alphaModes.length===1)e.setAlphaMode(t.alphaMode);else for(let i=0;i<t.alphaModes.length;i++){const s=t.alphaModes[i];e.setAlphaMode(s!==void 0?s:2,!1,i)}}render(e,t,i){const s=this.getScene(),n=s.getEngine();this._internalAbstractMeshDataInfo._isActiveIntermediate?this._internalAbstractMeshDataInfo._isActiveIntermediate=!1:this._internalAbstractMeshDataInfo._isActive=!1;const l=s.activeCameras?.length??0,r=l>1&&s.activeCamera===s.activeCameras[0]||l<=1,o=this._occlusionDataStorage&&this._occlusionDataStorage.occlusionForRenderPassId!==-1&&this._occlusionDataStorage.occlusionForRenderPassId!==n.currentRenderPassId;if(r&&this._checkOcclusionQuery(o)&&!this._occlusionDataStorage.forceRenderingWhenOccluded)return this;const c=this._getInstancesRenderList(e._id,!!i);if(c.mustReturn)return this;if(!this._geometry||!this._geometry.getVertexBuffers()||!this._unIndexed&&!this._geometry.getIndexBuffer())return this;const f=n._recordsDraws&&this._canRecordDraw(e,c,i);if(n._recordsDraws&&!f){e._drawWrapper._recordedMaterial=null;const L=e.getMaterial();L?._dropRecordedDrawReferences(),(this._runsCodeOnDraw()||L?._runsCodeOnBind())&&n._recordedDrawReferencesEpoch++}if(f){const L=this._getUnchangedRecordedDraw(e),H=e.getMesh()._internalAbstractMeshDataInfo,B=H._pipelineWaitOwner??H;if(L&&c.renderSelf[e._id]&&n._canEncodeRecordedDraw(L,B)){t&&this._setAlphaModes(n,e.getMaterial());const F=L.effect;for(const j of s._beforeRenderingMeshStage)j.action(this,e,c,F);e.getMaterial()._setStates(L._recordedReverse),n._replayRecordedDraw(L,B),this._uniformBuffer._markBufferUsed();for(const j of s._afterRenderingMeshStage)j.action(this,e,c,F);return this}n._keepInheritedState(e._drawWrapper)}let u=0,d=null;this.ignoreCameraMaxZ&&s.activeCamera&&!s._isInIntermediateRendering()&&(u=s.activeCamera.maxZ,d=s.activeCamera,s.activeCamera.maxZ=0,s.updateTransformMatrix(!0)),this._internalMeshDataInfo._onBeforeRenderObservable&&this._internalMeshDataInfo._onBeforeRenderObservable.notifyObservers(this);const _=e.getRenderingMesh(),g=c.hardwareInstancedRendering[e._id]||_.hasThinInstances||!!this._userInstancedBuffersStorage&&!e.getMesh()._internalAbstractMeshDataInfo._actAsRegularMesh,E=this._instanceDataStorage,m=e.getMaterial();if(!m)return d&&(d.maxZ=u,s.updateTransformMatrix(!0)),this;if(!E.isFrozen||!this._internalMeshDataInfo._effectiveMaterial||this._internalMeshDataInfo._effectiveMaterial!==m){if(m._storeEffectOnSubMeshes){if(!m.isReadyForSubMesh(this,e,g))return d&&(d.maxZ=u,s.updateTransformMatrix(!0)),this}else if(!m.isReady(this,g))return d&&(d.maxZ=u,s.updateTransformMatrix(!0)),this;this._internalMeshDataInfo._effectiveMaterial=m}else if(m._storeEffectOnSubMeshes&&!e._drawWrapper?._wasPreviouslyReady||!m._storeEffectOnSubMeshes&&!m._getDrawWrapper()._wasPreviouslyReady)return d&&(d.maxZ=u,s.updateTransformMatrix(!0)),this;t&&this._setAlphaModes(n,this._internalMeshDataInfo._effectiveMaterial);let S;this._internalMeshDataInfo._effectiveMaterial._storeEffectOnSubMeshes?S=e._drawWrapper:S=this._internalMeshDataInfo._effectiveMaterial._getDrawWrapper();const C=S?.effect??null;for(const L of s._beforeRenderingMeshStage)L.action(this,e,c,C);if(!S||!C)return d&&(d.maxZ=u,s.updateTransformMatrix(!0)),this;const p=i||this;this._internalMeshDataInfo._effectiveSideOrientation=this._getDrawSideOrientation(this._internalMeshDataInfo._effectiveMaterial,p);const M=this._internalMeshDataInfo._effectiveMaterial._preBind(S,this._internalMeshDataInfo._effectiveSideOrientation);this._internalMeshDataInfo._effectiveMaterial.forceDepthWrite&&n.setDepthWrite(!0);const R=this._internalMeshDataInfo._effectiveMaterial,b=R.fillMode;this._internalMeshDataInfo._onBeforeBindObservable&&this._internalMeshDataInfo._onBeforeBindObservable.notifyObservers(this),g||this._bind(e,C,b,!1);const D=p.getWorldMatrix();R._storeEffectOnSubMeshes?R.bindForSubMesh(D,this,e):R.bind(D,this);try{Ht._BindAttachmentsForEffect(n,C)&&(!R.backFaceCulling&&R.separateCullingPass&&(n.setState(!0,R.zOffset,!1,!M,R.cullBackFaces,R.stencil,R.zOffsetUnits),this._processRendering(this,e,C,b,c,g,this._onBeforeDraw,this._internalMeshDataInfo._effectiveMaterial),n.setState(!0,R.zOffset,!1,M,R.cullBackFaces,R.stencil,R.zOffsetUnits),this._internalMeshDataInfo._onBetweenPassObservable&&this._internalMeshDataInfo._onBetweenPassObservable.notifyObservers(e)),this._processRendering(this,e,C,b,c,g,this._onBeforeDraw,this._internalMeshDataInfo._effectiveMaterial))}finally{Ht._RestoreAttachments(n)}this._internalMeshDataInfo._effectiveMaterial.unbind(),f&&S===e._drawWrapper&&c.renderSelf[e._id]&&(S._recordedReverse=M,this._keepRecordedDraw(S,e,R,p,!0));for(const L of s._afterRenderingMeshStage)L.action(this,e,c,C);return this._internalMeshDataInfo._onAfterRenderObservable&&this._internalMeshDataInfo._onAfterRenderObservable.notifyObservers(this),d&&(d.maxZ=u,s.updateTransformMatrix(!0)),s.performancePriority===2&&!E.isFrozen&&this._freeze(),this}cleanMatrixWeights(){this.isVerticesDataPresent(A.MatricesWeightsKind)&&(this.isVerticesDataPresent(A.MatricesWeightsExtraKind)?this._normalizeSkinWeightsAndExtra():this._normalizeSkinFourWeights())}_normalizeSkinFourWeights(){const e=this.getVerticesData(A.MatricesWeightsKind),t=e.length;for(let i=0;i<t;i+=4){const s=e[i]+e[i+1]+e[i+2]+e[i+3];if(s===0)e[i]=1;else{const n=1/s;e[i]*=n,e[i+1]*=n,e[i+2]*=n,e[i+3]*=n}}this.setVerticesData(A.MatricesWeightsKind,e)}_normalizeSkinWeightsAndExtra(){const e=this.getVerticesData(A.MatricesWeightsExtraKind),t=this.getVerticesData(A.MatricesWeightsKind),i=t.length;for(let s=0;s<i;s+=4){let n=t[s]+t[s+1]+t[s+2]+t[s+3];if(n+=e[s]+e[s+1]+e[s+2]+e[s+3],n===0)t[s]=1;else{const l=1/n;t[s]*=l,t[s+1]*=l,t[s+2]*=l,t[s+3]*=l,e[s]*=l,e[s+1]*=l,e[s+2]*=l,e[s+3]*=l}}this.setVerticesData(A.MatricesWeightsKind,t),this.setVerticesData(A.MatricesWeightsKind,e)}validateSkinning(){const e=this.getVerticesData(A.MatricesWeightsExtraKind),t=this.getVerticesData(A.MatricesWeightsKind);if(t===null||this.skeleton==null)return{skinned:!1,valid:!0,report:"not skinned"};const i=t.length;let s=0,n=0,l=0,r=0;const o=e===null?4:8,c=[];for(let m=0;m<=o;m++)c[m]=0;const f=.001;for(let m=0;m<i;m+=4){let S=t[m],C=S,p=C===0?0:1;for(let M=1;M<o;M++){const R=M<4?t[m+M]:e[m+M-4];R>S&&s++,R!==0&&p++,C+=R,S=R}if(c[p]++,p>l&&(l=p),C===0)n++;else{const M=1/C;let R=0;for(let b=0;b<o;b++)b<4?R+=Math.abs(t[m+b]-t[m+b]*M):R+=Math.abs(e[m+b-4]-e[m+b-4]*M);R>f&&r++}}const u=this.skeleton.bones.length,d=this.getVerticesData(A.MatricesIndicesKind),_=this.getVerticesData(A.MatricesIndicesExtraKind);let g=0;for(let m=0;m<i;m+=4)for(let S=0;S<o;S++){const C=S<4?d[m+S]:_[m+S-4];(C>=u||C<0)&&g++}const E="Number of Weights = "+i/4+`
Maximum influences = `+l+`
Missing Weights = `+n+`
Not Sorted = `+s+`
Not Normalized = `+r+`
WeightCounts = [`+c+`]
Number of bones = `+u+`
Bad Bone Indices = `+g;return{skinned:!0,valid:n===0&&r===0&&g===0,report:E}}_checkDelayState(){const e=this.getScene();return this._geometry?this._geometry.load(e):this.delayLoadState===4&&(this.delayLoadState=2,this._queueLoad(e)),this}_queueLoad(e){e.addPendingData(this);const t=this.delayLoadingFile.indexOf(".babylonbinarymeshdata")!==-1;return(async()=>{try{const i=await e._loadDelayedFileAsync(this.delayLoadingFile,t,!0);i instanceof ArrayBuffer?this._delayLoadingFunction(i,this):this._delayLoadingFunction(JSON.parse(i),this);for(const s of this.instances)s.refreshBoundingInfo(),s._syncSubMeshes();this.delayLoadState=1,e.removePendingData(this)}catch(i){e.removePendingData(this),e.isDisposed||se.Error(`Unable to delay load geometry data for mesh "${this.name}" from "${this.delayLoadingFile}": ${i}`)}})(),this}isInFrustum(e){return this.delayLoadState===2||!super.isInFrustum(e)?!1:(this._checkDelayState(),!0)}setMaterialById(e){const t=this.getScene().materials;let i;for(i=t.length-1;i>-1;i--)if(t[i].id===e)return this.material=t[i],this;const s=this.getScene().multiMaterials;for(i=s.length-1;i>-1;i--)if(s[i].id===e)return this.material=s[i],this;return this}getAnimatables(){const e=[];return this.material&&e.push(this.material),this.skeleton&&e.push(this.skeleton),e}bakeTransformIntoVertices(e){if(!this.isVerticesDataPresent(A.PositionKind))return this;const t=this.subMeshes.splice(0);this._resetPointsArrayCache();let i=this.getVerticesData(A.PositionKind);const s=G.Zero();let n;for(n=0;n<i.length;n+=3)G.TransformCoordinatesFromFloatsToRef(i[n],i[n+1],i[n+2],e,s).toArray(i,n);if(this.setVerticesData(A.PositionKind,i,this.getVertexBuffer(A.PositionKind).isUpdatable()),this.isVerticesDataPresent(A.NormalKind)){for(i=this.getVerticesData(A.NormalKind),n=0;n<i.length;n+=3)G.TransformNormalFromFloatsToRef(i[n],i[n+1],i[n+2],e,s).normalize().toArray(i,n);this.setVerticesData(A.NormalKind,i,this.getVertexBuffer(A.NormalKind).isUpdatable())}if(this.isVerticesDataPresent(A.TangentKind)){for(i=this.getVerticesData(A.TangentKind),n=0;n<i.length;n+=4)G.TransformNormalFromFloatsToRef(i[n],i[n+1],i[n+2],e,s).normalize().toArray(i,n);this.setVerticesData(A.TangentKind,i,this.getVertexBuffer(A.TangentKind).isUpdatable())}return e.determinant()<0&&this.flipFaces(),this.releaseSubMeshes(),this.subMeshes=t,this._invalidateVertexBufferBindings(),this}bakeCurrentTransformIntoVertices(e=!0,t=!1){return t&&this.makeGeometryUnique(),this.bakeTransformIntoVertices(this.computeWorldMatrix(!0)),this.resetLocalMatrix(e),this}get _positions(){return this._internalAbstractMeshDataInfo._positions||this._geometry&&this._geometry._positions||null}_resetPointsArrayCache(){return this._geometry&&this._geometry._resetPointsArrayCache(),this}_generatePointsArray(){return this._geometry?this._geometry._generatePointsArray():!1}clone(e="",t=null,i,s=!0){if(t&&t._addToSceneRootNodes===void 0){const n=t;return St.source=this,St.doNotCloneChildren=n.doNotCloneChildren,St.clonePhysicsImpostor=n.clonePhysicsImpostor,St.cloneThinInstances=n.cloneThinInstances,new K(e,this.getScene(),St)}return new K(e,this.getScene(),t,this,i,s)}dispose(e,t=!1){this.morphTargetManager=null,this._geometry&&this._geometry.releaseForMesh(this,!0);const i=this._internalMeshDataInfo;if(i._onBeforeDrawObservable&&i._onBeforeDrawObservable.clear(),i._onBeforeBindObservable&&i._onBeforeBindObservable.clear(),i._onBeforeRenderObservable&&i._onBeforeRenderObservable.clear(),i._onAfterRenderObservable&&i._onAfterRenderObservable.clear(),i._onBetweenPassObservable&&i._onBetweenPassObservable.clear(),this._scene.useClonedMeshMap){if(i.meshMap)for(const s in i.meshMap){const n=i.meshMap[s];n&&(n._internalMeshDataInfo._source=null,i.meshMap[s]=void 0)}i._source&&i._source._internalMeshDataInfo.meshMap&&(i._source._internalMeshDataInfo.meshMap[this.uniqueId]=void 0)}else{const s=this.getScene().meshes;for(const n of s){const l=n;l._internalMeshDataInfo&&l._internalMeshDataInfo._source&&l._internalMeshDataInfo._source===this&&(l._internalMeshDataInfo._source=null)}}i._source=null,this._disposeInstanceSpecificData(),this._disposeThinInstanceSpecificData(),this._internalMeshDataInfo._checkReadinessObserver&&this._scene.onBeforeRenderObservable.remove(this._internalMeshDataInfo._checkReadinessObserver),super.dispose(e,t)}_disposeInstanceSpecificData(){}_disposeThinInstanceSpecificData(){}_invalidateInstanceVertexArrayObject(){}_invalidateVertexBufferBindings(){if(this.getEngine().isWebGPU&&this.subMeshes)for(const e of this.subMeshes)e._invalidateVertexBuffers()}applyDisplacementMap(e,t,i,s,n,l,r=!1,o){const c=this.getScene();return Yu(e,u=>{const d=u.width,_=u.height,E=this.getEngine().createCanvas(d,_).getContext("2d");E.drawImage(u,0,0);const m=E.getImageData(0,0,d,_).data;this.applyDisplacementMapFromBuffer(m,d,_,t,i,n,l,r),s&&s(this)},o||(()=>{}),c.offlineProvider),this}applyDisplacementMapFromBuffer(e,t,i,s,n,l,r,o=!1){if(!this.isVerticesDataPresent(A.PositionKind)||!this.isVerticesDataPresent(A.NormalKind)||!this.isVerticesDataPresent(A.UVKind))return se.Warn("Cannot call applyDisplacementMap: Given mesh is not complete. Position, Normal or UV are missing"),this;const c=this.getVerticesData(A.PositionKind,!0,!0),f=this.getVerticesData(A.NormalKind),u=this.getVerticesData(A.UVKind);let d=G.Zero();const _=G.Zero(),g=Ye.Zero();l=l||Ye.Zero(),r=r||new Ye(1,1);for(let E=0;E<c.length;E+=3){G.FromArrayToRef(c,E,d),G.FromArrayToRef(f,E,_),Ye.FromArrayToRef(u,E/3*2,g);const m=Math.abs(g.x*r.x+l.x%1)*(t-1)%t|0,S=Math.abs(g.y*r.y+l.y%1)*(i-1)%i|0,C=(m+S*t)*4,p=e[C]/255,M=e[C+1]/255,R=e[C+2]/255,b=p*.3+M*.59+R*.11;_.normalize(),_.scaleInPlace(s+(n-s)*b),d=d.add(_),d.toArray(c,E)}return Xe.ComputeNormals(c,this.getIndices(),f),o?(this.setVerticesData(A.PositionKind,c),this.setVerticesData(A.NormalKind,f),this.setVerticesData(A.UVKind,u)):(this.updateVerticesData(A.PositionKind,c),this.updateVerticesData(A.NormalKind,f)),this}_getFlattenedNormals(e,t){const i=new Float32Array(e.length*3);let s=0;const n=this.sideOrientation===(this._scene.useRightHandedSystem?1:0);for(let l=0;l<e.length;l+=3){const r=G.FromArray(t,e[l]*3),o=G.FromArray(t,e[l+1]*3),c=G.FromArray(t,e[l+2]*3),f=r.subtract(o),u=c.subtract(o),d=G.Normalize(G.Cross(f,u));n&&d.scaleInPlace(-1);for(let _=0;_<3;_++)i[s++]=d.x,i[s++]=d.y,i[s++]=d.z}return i}_convertToUnIndexedMesh(e=!1){const t=this.getVerticesDataKinds().filter(o=>!this.getVertexBuffer(o)?.getIsInstanced()),i=this.getIndices(!1,!0),s={},n=(o,c)=>{const f=new Float32Array(i.length*c);let u=0;for(let d=0;d<i.length;d++)for(let _=0;_<c;_++)f[u++]=o[i[d]*c+_];return f},l=this.getBoundingInfo(),r=this.geometry?this.subMeshes.slice(0):[];for(const o of t)s[o]=this.getVerticesData(o);for(const o of t){const c=this.getVertexBuffer(o),f=c.getSize();if(e&&o===A.NormalKind){const u=this._getFlattenedNormals(i,s[A.PositionKind]);this.setVerticesData(A.NormalKind,u,c.isUpdatable(),f)}else this.setVerticesData(o,n(s[o],f),c.isUpdatable(),f)}if(this.morphTargetManager){for(let o=0;o<this.morphTargetManager.numTargets;o++){const c=this.morphTargetManager.getTarget(o),f=c.getPositions();c.setPositions(n(f,3));const u=c.getNormals();u&&c.setNormals(e?this._getFlattenedNormals(i,f):n(u,3));const d=c.getTangents();d&&c.setTangents(n(d,3));const _=c.getUVs();_&&c.setUVs(n(_,2));const g=c.getColors();g&&c.setColors(n(g,4))}this.morphTargetManager.synchronize()}for(let o=0;o<i.length;o++)i[o]=o;this.setIndices(i),this._unIndexed=!0,this.releaseSubMeshes();for(const o of r){const c=o.getBoundingInfo();Pt.AddToMesh(o.materialIndex,o.indexStart,o.indexCount,o.indexStart,o.indexCount,this).setBoundingInfo(c)}return this.setBoundingInfo(l),this.synchronizeInstances(),this}convertToFlatShadedMesh(){return this._convertToUnIndexedMesh(!0)}convertToUnIndexedMesh(){return this._convertToUnIndexedMesh()}flipFaces(e=!1){const t=Xe.ExtractFromMesh(this);let i;if(e&&this.isVerticesDataPresent(A.NormalKind)&&t.normals){for(i=0;i<t.normals.length;i++)t.normals[i]*=-1;this.setVerticesData(A.NormalKind,t.normals,this.isVertexBufferUpdatable(A.NormalKind))}if(t.indices){let s;for(i=0;i<t.indices.length;i+=3)s=t.indices[i+1],t.indices[i+1]=t.indices[i+2],t.indices[i+2]=s;this.setIndices(t.indices,null,this.isVertexBufferUpdatable(A.PositionKind),!0)}return this}increaseVertices(e=1){const t=Xe.ExtractFromMesh(this),i=t.indices&&!Array.isArray(t.indices)&&Array.from?Array.from(t.indices):t.indices,s=t.positions&&!Array.isArray(t.positions)&&Array.from?Array.from(t.positions):t.positions,n=t.uvs&&!Array.isArray(t.uvs)&&Array.from?Array.from(t.uvs):t.uvs,l=t.normals&&!Array.isArray(t.normals)&&Array.from?Array.from(t.normals):t.normals;if(!i||!s)se.Warn("Couldn't increase number of vertices : VertexData must contain at least indices and positions");else{t.indices=i,t.positions=s,n&&(t.uvs=n),l&&(t.normals=l);const r=e+1,o=[];for(let R=0;R<r+1;R++)o[R]=[];let c,f;const u=new G(0,0,0),d=new G(0,0,0),_=new Ye(0,0),g=[],E=[],m=[];let S,C=s.length,p;n&&(p=n.length);let M;l&&(M=l.length);for(let R=0;R<i.length;R+=3){E[0]=i[R],E[1]=i[R+1],E[2]=i[R+2];for(let b=0;b<3;b++)if(c=E[b],f=E[(b+1)%3],m[c]===void 0&&m[f]===void 0?(m[c]=[],m[f]=[]):(m[c]===void 0&&(m[c]=[]),m[f]===void 0&&(m[f]=[])),m[c][f]===void 0&&m[f][c]===void 0){m[c][f]=[],u.x=(s[3*f]-s[3*c])/r,u.y=(s[3*f+1]-s[3*c+1])/r,u.z=(s[3*f+2]-s[3*c+2])/r,l&&(d.x=(l[3*f]-l[3*c])/r,d.y=(l[3*f+1]-l[3*c+1])/r,d.z=(l[3*f+2]-l[3*c+2])/r),n&&(_.x=(n[2*f]-n[2*c])/r,_.y=(n[2*f+1]-n[2*c+1])/r),m[c][f].push(c);for(let D=1;D<r;D++)m[c][f].push(s.length/3),s[C++]=s[3*c]+D*u.x,s[C++]=s[3*c+1]+D*u.y,s[C++]=s[3*c+2]+D*u.z,l&&(l[M++]=l[3*c]+D*d.x,l[M++]=l[3*c+1]+D*d.y,l[M++]=l[3*c+2]+D*d.z),n&&(n[p++]=n[2*c]+D*_.x,n[p++]=n[2*c+1]+D*_.y);m[c][f].push(f),m[f][c]=[],S=m[c][f].length;for(let D=0;D<S;D++)m[f][c][D]=m[c][f][S-1-D]}o[0][0]=i[R],o[1][0]=m[i[R]][i[R+1]][1],o[1][1]=m[i[R]][i[R+2]][1];for(let b=2;b<r;b++){o[b][0]=m[i[R]][i[R+1]][b],o[b][b]=m[i[R]][i[R+2]][b],u.x=(s[3*o[b][b]]-s[3*o[b][0]])/b,u.y=(s[3*o[b][b]+1]-s[3*o[b][0]+1])/b,u.z=(s[3*o[b][b]+2]-s[3*o[b][0]+2])/b,l&&(d.x=(l[3*o[b][b]]-l[3*o[b][0]])/b,d.y=(l[3*o[b][b]+1]-l[3*o[b][0]+1])/b,d.z=(l[3*o[b][b]+2]-l[3*o[b][0]+2])/b),n&&(_.x=(n[2*o[b][b]]-n[2*o[b][0]])/b,_.y=(n[2*o[b][b]+1]-n[2*o[b][0]+1])/b);for(let D=1;D<b;D++)o[b][D]=s.length/3,s[C++]=s[3*o[b][0]]+D*u.x,s[C++]=s[3*o[b][0]+1]+D*u.y,s[C++]=s[3*o[b][0]+2]+D*u.z,l&&(l[M++]=l[3*o[b][0]]+D*d.x,l[M++]=l[3*o[b][0]+1]+D*d.y,l[M++]=l[3*o[b][0]+2]+D*d.z),n&&(n[p++]=n[2*o[b][0]]+D*_.x,n[p++]=n[2*o[b][0]+1]+D*_.y)}o[r]=m[i[R+1]][i[R+2]],g.push(o[0][0],o[1][0],o[1][1]);for(let b=1;b<r;b++){let D;for(D=0;D<b;D++)g.push(o[b][D],o[b+1][D],o[b+1][D+1]),g.push(o[b][D],o[b+1][D+1],o[b][D+1]);g.push(o[b][D],o[b+1][D],o[b+1][D+1])}}t.indices=g,t.applyToMesh(this,this.isVertexBufferUpdatable(A.PositionKind))}}forceSharedVertices(){const e=Xe.ExtractFromMesh(this),t=e.uvs,i=e.indices,s=e.positions,n=e.colors,l=e.matricesIndices,r=e.matricesWeights,o=e.matricesIndicesExtra,c=e.matricesWeightsExtra;if(i===void 0||s===void 0||i===null||s===null)se.Warn("VertexData contains empty entries");else{const f=[],u=[],d=[],_=[],g=[],E=[],m=[],S=[];let C,p=0;const M={};let R,b;for(let L=0;L<i.length;L+=3){b=[i[L],i[L+1],i[L+2]],C=[];for(let H=0;H<3;H++){C[H]="";for(let B=0;B<3;B++)Math.abs(s[3*b[H]+B])<1e-8&&(s[3*b[H]+B]=0),C[H]+=s[3*b[H]+B]+"|"}if(!(C[0]==C[1]||C[0]==C[2]||C[1]==C[2]))for(let H=0;H<3;H++){if(R=M[C[H]],R===void 0){M[C[H]]=p,R=p++;for(let B=0;B<3;B++)f.push(s[3*b[H]+B]);if(n!=null)for(let B=0;B<4;B++)_.push(n[4*b[H]+B]);if(t!=null)for(let B=0;B<2;B++)d.push(t[2*b[H]+B]);if(l!=null)for(let B=0;B<4;B++)g.push(l[4*b[H]+B]);if(r!=null)for(let B=0;B<4;B++)E.push(r[4*b[H]+B]);if(o!=null)for(let B=0;B<4;B++)m.push(o[4*b[H]+B]);if(c!=null)for(let B=0;B<4;B++)S.push(c[4*b[H]+B])}u.push(R)}}const D=[];Xe.ComputeNormals(f,u,D),e.positions=f,e.indices=u,e.normals=D,t!=null&&(e.uvs=d),n!=null&&(e.colors=_),l!=null&&(e.matricesIndices=g),r!=null&&(e.matricesWeights=E),o!=null&&(e.matricesIndicesExtra=m),r!=null&&(e.matricesWeightsExtra=S),e.applyToMesh(this,this.isVertexBufferUpdatable(A.PositionKind))}}static _instancedMeshFactory(e,t){throw Ee("InstancedMesh")}static _PhysicsImpostorParser(e,t,i){throw Ee("PhysicsImpostor")}createInstance(e){const t=K._instancedMeshFactory(e,this);return t.parent=this.parent,t}synchronizeInstances(){for(let e=0;e<this.instances.length;e++)this.instances[e]._syncSubMeshes();return this}optimizeIndices(e){const t=this.getIndices(),i=this.getVerticesData(A.PositionKind);if(!i||!t)return this;const s=[];for(let l=0;l<i.length;l=l+3)s.push(G.FromArray(i,l));const n=[];return Ku.SyncAsyncForLoop(s.length,40,l=>{const r=s.length-1-l,o=s[r];for(let c=0;c<r;++c){const f=s[c];if(o.equals(f)){n[r]=c;break}}},()=>{for(let r=0;r<t.length;++r)t[r]=n[t[r]]||t[r];const l=this.subMeshes.slice(0);this.setIndices(t),this.subMeshes=l,e&&e(this)}),this}serialize(e={}){e.name=this.name,e.id=this.id,e.uniqueId=this.uniqueId,e.type=this.getClassName(),Re&&Re.HasTags(this)&&(e.tags=Re.GetTags(this)),e.position=this.position.asArray(),this.rotationQuaternion?e.rotationQuaternion=this.rotationQuaternion.asArray():this.rotation&&(e.rotation=this.rotation.asArray()),e.scaling=this.scaling.asArray(),this._postMultiplyPivotMatrix?e.pivotMatrix=this.getPivotMatrix().asArray():e.localMatrix=this.getPivotMatrix().asArray(),e.isEnabled=this.isEnabled(!1),e.isVisible=this.isVisible,e.infiniteDistance=this.infiniteDistance,e.pickable=this.isPickable,e.receiveShadows=this.receiveShadows,e.billboardMode=this.billboardMode,e.visibility=this.visibility,e.alwaysSelectAsActiveMesh=this.alwaysSelectAsActiveMesh,e.checkCollisions=this.checkCollisions,e.ellipsoid=this.ellipsoid.asArray(),e.ellipsoidOffset=this.ellipsoidOffset.asArray(),e.doNotSyncBoundingInfo=this.doNotSyncBoundingInfo,e.isBlocker=this.isBlocker,e.sideOrientation=this.sideOrientation,this._isWorldMatrixFrozen&&(e.freezeWorldMatrix=!0),this.parent&&this.parent._serializeAsParent(e),e.isUnIndexed=this.isUnIndexed;const t=this._geometry;if(t&&this.subMeshes){e.geometryUniqueId=t.uniqueId,e.geometryId=t.id,e.subMeshes=[];for(let i=0;i<this.subMeshes.length;i++){const s=this.subMeshes[i];e.subMeshes.push({materialIndex:s.materialIndex,verticesStart:s.verticesStart,verticesCount:s.verticesCount,indexStart:s.indexStart,indexCount:s.indexCount})}}if(this.material?this.material.doNotSerialize||(e.materialUniqueId=this.material.uniqueId,e.materialId=this.material.id):(this.material=null,e.materialUniqueId=this._scene.defaultMaterial.uniqueId,e.materialId=this._scene.defaultMaterial.id),this.morphTargetManager&&(e.morphTargetManagerId=this.morphTargetManager.uniqueId),this.skeleton&&(e.skeletonId=this.skeleton.id,e.skeletonUniqueId=this.skeleton.uniqueId,e.numBoneInfluencers=this.numBoneInfluencers),this.getScene()._getComponent(wi.NAME_PHYSICSENGINE)){const i=this.getPhysicsImpostor?.();i&&(e.physicsMass=i.getParam("mass"),e.physicsFriction=i.getParam("friction"),e.physicsRestitution=i.getParam("mass"),e.physicsImpostor=i.type)}this.metadata&&(e.metadata=this.metadata),this.meshBlendingTag!==0&&(e.meshBlendingTag=this.meshBlendingTag),e.instances=[];for(let i=0;i<this.instances.length;i++){const s=this.instances[i];if(s.doNotSerialize)continue;const n={name:s.name,id:s.id,isEnabled:s.isEnabled(!1),isVisible:s.isVisible,isPickable:s.isPickable,checkCollisions:s.checkCollisions,position:s.position.asArray(),scaling:s.scaling.asArray()};if(s.parent&&s.parent._serializeAsParent(n),s.rotationQuaternion?n.rotationQuaternion=s.rotationQuaternion.asArray():s.rotation&&(n.rotation=s.rotation.asArray()),this.getScene()._getComponent(wi.NAME_PHYSICSENGINE)){const l=s.getPhysicsImpostor?.();l&&(n.physicsMass=l.getParam("mass"),n.physicsFriction=l.getParam("friction"),n.physicsRestitution=l.getParam("mass"),n.physicsImpostor=l.type)}s.metadata&&(n.metadata=s.metadata),s.actionManager&&(n.actions=s.actionManager.serialize(s.name)),e.instances.push(n),Ze.AppendSerializedAnimations(s,n),n.ranges=s.serializeAnimationRanges()}if(this._thinInstanceDataStorage.instancesCount&&this._thinInstanceDataStorage.matrixData&&(e.thinInstances={instancesCount:this._thinInstanceDataStorage.instancesCount,matrixData:Array.from(this._thinInstanceDataStorage.matrixData),matrixBufferSize:this._thinInstanceDataStorage.matrixBufferSize,enablePicking:this.thinInstanceEnablePicking},this._userThinInstanceBuffersStorage)){const i={data:{},sizes:{},strides:{}};for(const s in this._userThinInstanceBuffersStorage.data)i.data[s]=Array.from(this._userThinInstanceBuffersStorage.data[s]),i.sizes[s]=this._userThinInstanceBuffersStorage.sizes[s],i.strides[s]=this._userThinInstanceBuffersStorage.strides[s];e.thinInstances.userThinInstance=i}return Ze.AppendSerializedAnimations(this,e),e.ranges=this.serializeAnimationRanges(),e.layerMask=this.layerMask,e.alphaIndex=this.alphaIndex,e.hasVertexAlpha=this.hasVertexAlpha,e.overlayAlpha=this.overlayAlpha,e.overlayColor=this.overlayColor.asArray(),e.renderOverlay=this.renderOverlay,e.applyFog=this.applyFog,this.actionManager&&(e.actions=this.actionManager.serialize(this.name)),e}_syncGeometryWithMorphTargetManager(){if(!this.geometry)return;this._markSubMeshesAsAttributesDirty();const e=this._internalAbstractMeshDataInfo._morphTargetManager;if(e&&e.vertexCount){if(e.vertexCount!==this.getTotalVertices()){se.Error("Mesh is incompatible with morph targets. Targets and mesh must all have the same vertices count."),this.morphTargetManager=null;return}if(e.isUsingTextureForTargets)return;for(let t=0;t<e.numInfluencers;t++){const i=e.getActiveTarget(t),s=i.getPositions();if(!s){se.Error("Invalid morph target. Target must have positions.");return}this.geometry.setVerticesData(A.PositionKind+t,s,!1,3);const n=i.getNormals();n&&this.geometry.setVerticesData(A.NormalKind+t,n,!1,3);const l=i.getTangents();l&&this.geometry.setVerticesData(A.TangentKind+t,l,!1,3);const r=i.getUVs();r&&this.geometry.setVerticesData(A.UVKind+"_"+t,r,!1,2);const o=i.getUV2s();o&&this.geometry.setVerticesData(A.UV2Kind+"_"+t,o,!1,2);const c=i.getColors();c&&this.geometry.setVerticesData(A.ColorKind+t,c,!1,4)}}else{let t=0;for(;this.geometry.isVerticesDataPresent(A.PositionKind+t);)this.geometry.removeVerticesData(A.PositionKind+t),this.geometry.isVerticesDataPresent(A.NormalKind+t)&&this.geometry.removeVerticesData(A.NormalKind+t),this.geometry.isVerticesDataPresent(A.TangentKind+t)&&this.geometry.removeVerticesData(A.TangentKind+t),this.geometry.isVerticesDataPresent(A.UVKind+"_"+t)&&this.geometry.removeVerticesData(A.UVKind+"_"+t),this.geometry.isVerticesDataPresent(A.UV2Kind+"_"+t)&&this.geometry.removeVerticesData(A.UV2Kind+"_"+t),this.geometry.isVerticesDataPresent(A.ColorKind+t)&&this.geometry.removeVerticesData(A.ColorKind+t),t++}}static Parse(e,t,i){let s,n=!1;if(e.type&&e.type==="LinesMesh"?s=K._LinesMeshParser(e,t):e.type&&e.type==="GroundMesh"?s=K._GroundMeshParser(e,t):e.type&&e.type==="GoldbergMesh"?s=K._GoldbergMeshParser(e,t):e.type&&e.type==="GreasedLineMesh"?s=K._GreasedLineMeshParser(e,t):e.type&&e.type==="TrailMesh"?s=K._TrailMeshParser(e,t):e.type&&e.type==="GaussianSplattingMesh"?(e._isCompound?s=K._GaussianSplattingCompoundMeshParser(e,t):s=K._GaussianSplattingMeshParser(e,t),n=!0):e.type&&e.type==="GaussianSplattingPartProxyMesh"?(s=K._GaussianSplattingPartProxyMeshParser(e,t),n=!0):s=new K(e.name,t),s.id=e.id,s._waitingParsedUniqueId=e.uniqueId,Re&&Re.AddTagsTo(s,e.tags),s.position=G.FromArray(e.position),e.metadata!==void 0&&(s.metadata=e.metadata),e.meshBlendingTag!==void 0&&(s.meshBlendingTag=e.meshBlendingTag),e.rotationQuaternion?s.rotationQuaternion=he.FromArray(e.rotationQuaternion):e.rotation&&(s.rotation=G.FromArray(e.rotation)),s.scaling=G.FromArray(e.scaling),e.localMatrix?s.setPreTransformMatrix($.FromArray(e.localMatrix)):e.pivotMatrix&&s.setPivotMatrix($.FromArray(e.pivotMatrix)),s.setEnabled(e.isEnabled),s.isVisible=e.isVisible,s.infiniteDistance=e.infiniteDistance,s.alwaysSelectAsActiveMesh=!!e.alwaysSelectAsActiveMesh,s.showBoundingBox=e.showBoundingBox,s.showSubMeshesBoundingBox=e.showSubMeshesBoundingBox,e.applyFog!==void 0&&(s.applyFog=e.applyFog),e.pickable!==void 0&&(s.isPickable=e.pickable),e.alphaIndex!==void 0&&(s.alphaIndex=e.alphaIndex),s.receiveShadows=e.receiveShadows,e.billboardMode!==void 0&&(s.billboardMode=e.billboardMode),e.visibility!==void 0&&(s.visibility=e.visibility),s.checkCollisions=e.checkCollisions,s.doNotSyncBoundingInfo=!!e.doNotSyncBoundingInfo,e.ellipsoid&&(s.ellipsoid=G.FromArray(e.ellipsoid)),e.ellipsoidOffset&&(s.ellipsoidOffset=G.FromArray(e.ellipsoidOffset)),e.overrideMaterialSideOrientation!=null&&(s.sideOrientation=e.overrideMaterialSideOrientation),e.sideOrientation!==void 0&&(s.sideOrientation=e.sideOrientation),e.isBlocker!==void 0&&(s.isBlocker=e.isBlocker),s._shouldGenerateFlatShading=e.useFlatShading,e.freezeWorldMatrix&&(s._waitingData.freezeWorldMatrix=e.freezeWorldMatrix),e.parentId!==void 0&&(s._waitingParentId=e.parentId),e.parentInstanceIndex!==void 0&&(s._waitingParentInstanceIndex=e.parentInstanceIndex),e.actions!==void 0&&(s._waitingData.actions=e.actions),e.overlayAlpha!==void 0&&(s.overlayAlpha=e.overlayAlpha),e.overlayColor!==void 0&&(s.overlayColor=oe.FromArray(e.overlayColor)),e.renderOverlay!==void 0&&(s.renderOverlay=e.renderOverlay),s.isUnIndexed=!!e.isUnIndexed,s.hasVertexAlpha=e.hasVertexAlpha,e.delayLoadingFile?(s.delayLoadState=4,s.delayLoadingFile=i+e.delayLoadingFile,s.buildBoundingInfo(G.FromArray(e.boundingBoxMinimum),G.FromArray(e.boundingBoxMaximum)),e._binaryInfo&&(s._binaryInfo=e._binaryInfo),s._delayInfo=[],e.hasUVs&&s._delayInfo.push(A.UVKind),e.hasUVs2&&s._delayInfo.push(A.UV2Kind),e.hasUVs3&&s._delayInfo.push(A.UV3Kind),e.hasUVs4&&s._delayInfo.push(A.UV4Kind),e.hasUVs5&&s._delayInfo.push(A.UV5Kind),e.hasUVs6&&s._delayInfo.push(A.UV6Kind),e.hasColors&&s._delayInfo.push(A.ColorKind),e.hasMatricesIndices&&s._delayInfo.push(A.MatricesIndicesKind),e.hasMatricesWeights&&s._delayInfo.push(A.MatricesWeightsKind),s._delayLoadingFunction=ze._ImportGeometry,dl.ForceFullSceneLoadingForIncremental&&s._checkDelayState()):n||ze._ImportGeometry(e,s),e.materialUniqueId?s._waitingMaterialId=e.materialUniqueId:e.materialId&&(s._waitingMaterialId=e.materialId),e.morphTargetManagerId>-1&&(s._waitingMorphTargetManagerId=e.morphTargetManagerId),e.skeletonId!==void 0&&e.skeletonId!==null&&(s.skeleton=t.getLastSkeletonById(e.skeletonId),s._waitingSkeletonId=e.skeletonId,e.numBoneInfluencers&&(s.numBoneInfluencers=e.numBoneInfluencers)),e.skeletonUniqueId!==void 0&&e.skeletonUniqueId!==null&&(s._waitingSkeletonUniqueId=e.skeletonUniqueId),e.animations){for(let l=0;l<e.animations.length;l++){const r=e.animations[l],o=Ji("BABYLON.Animation");o&&s.animations.push(o.Parse(r))}kt.ParseAnimationRanges(s,e,t)}if(e.autoAnimate&&t.beginAnimation(s,e.autoAnimateFrom,e.autoAnimateTo,e.autoAnimateLoop,e.autoAnimateSpeed||1),e.layerMask&&!isNaN(e.layerMask)?s.layerMask=Math.abs(parseInt(e.layerMask)):s.layerMask=268435455,e.physicsImpostor&&(s.physicsImpostor=K._PhysicsImpostorParser(t,s,e)),e.lodMeshIds&&(s._waitingData.lods={ids:e.lodMeshIds,distances:e.lodDistances?e.lodDistances:null,coverages:e.lodCoverages?e.lodCoverages:null}),e.instances)for(let l=0;l<e.instances.length;l++){const r=e.instances[l],o=s.createInstance(r.name);if(r.id&&(o.id=r.id),Re&&(r.tags?Re.AddTagsTo(o,r.tags):Re.AddTagsTo(o,e.tags)),o.position=G.FromArray(r.position),r.metadata!==void 0&&(o.metadata=r.metadata),r.parentId!==void 0&&(o._waitingParentId=r.parentId),r.parentInstanceIndex!==void 0&&(o._waitingParentInstanceIndex=r.parentInstanceIndex),r.isEnabled!==void 0&&r.isEnabled!==null&&o.setEnabled(r.isEnabled),r.isVisible!==void 0&&r.isVisible!==null&&(o.isVisible=r.isVisible),r.isPickable!==void 0&&r.isPickable!==null&&(o.isPickable=r.isPickable),r.rotationQuaternion?o.rotationQuaternion=he.FromArray(r.rotationQuaternion):r.rotation&&(o.rotation=G.FromArray(r.rotation)),o.scaling=G.FromArray(r.scaling),r.checkCollisions!=null&&r.checkCollisions!=null&&(o.checkCollisions=r.checkCollisions),r.pickable!=null&&r.pickable!=null&&(o.isPickable=r.pickable),r.showBoundingBox!=null&&r.showBoundingBox!=null&&(o.showBoundingBox=r.showBoundingBox),r.showSubMeshesBoundingBox!=null&&r.showSubMeshesBoundingBox!=null&&(o.showSubMeshesBoundingBox=r.showSubMeshesBoundingBox),r.alphaIndex!=null&&r.showSubMeshesBoundingBox!=null&&(o.alphaIndex=r.alphaIndex),r.physicsImpostor&&(o.physicsImpostor=K._PhysicsImpostorParser(t,o,r)),r.actions!==void 0&&(o._waitingData.actions=r.actions),r.animations){for(let c=0;c<r.animations.length;c++){const f=r.animations[c],u=Ji("BABYLON.Animation");u&&o.animations.push(u.Parse(f))}kt.ParseAnimationRanges(o,r,t),r.autoAnimate&&t.beginAnimation(o,r.autoAnimateFrom,r.autoAnimateTo,r.autoAnimateLoop,r.autoAnimateSpeed||1)}}if(e.thinInstances){const l=e.thinInstances;if(s.thinInstanceEnablePicking=!!l.enablePicking,l.matrixData?(s.thinInstanceSetBuffer("matrix",new Float32Array(l.matrixData),16,!1),s._thinInstanceDataStorage.matrixBufferSize=l.matrixBufferSize,s._thinInstanceDataStorage.instancesCount=l.instancesCount):s._thinInstanceDataStorage.matrixBufferSize=l.matrixBufferSize,e.thinInstances.userThinInstance){const r=e.thinInstances.userThinInstance;for(const o in r.data)s.thinInstanceSetBuffer(o,new Float32Array(r.data[o]),r.strides[o],!1),s._userThinInstanceBuffersStorage.sizes[o]=r.sizes[o]}}return s}setPositionsForCPUSkinning(){const e=this._internalMeshDataInfo;if(!e._sourcePositions){const t=this.getVerticesData(A.PositionKind);if(!t)return e._sourcePositions;e._sourcePositions=new Float32Array(t),this.isVertexBufferUpdatable(A.PositionKind)||this.setVerticesData(A.PositionKind,t,!0)}return e._sourcePositions}setNormalsForCPUSkinning(){const e=this._internalMeshDataInfo;if(!e._sourceNormals){const t=this.getVerticesData(A.NormalKind);if(!t)return e._sourceNormals;e._sourceNormals=new Float32Array(t),this.isVertexBufferUpdatable(A.NormalKind)||this.setVerticesData(A.NormalKind,t,!0)}return e._sourceNormals}applySkeleton(e){if(!this.geometry)return this;if(this.geometry._softwareSkinningFrameId==this.getScene().getFrameId())return this;if(this.geometry._softwareSkinningFrameId=this.getScene().getFrameId(),!this.isVerticesDataPresent(A.PositionKind))return this;if(!this.isVerticesDataPresent(A.MatricesIndicesKind))return this;if(!this.isVerticesDataPresent(A.MatricesWeightsKind))return this;const t=this.isVerticesDataPresent(A.NormalKind),i=this._internalMeshDataInfo;if(!i._sourcePositions){const S=this.subMeshes.slice();this.setPositionsForCPUSkinning(),this.subMeshes=S}t&&!i._sourceNormals&&this.setNormalsForCPUSkinning();let s=this.getVerticesData(A.PositionKind);if(!s)return this;s instanceof Float32Array||(s=new Float32Array(s));let n=this.getVerticesData(A.NormalKind);if(t){if(!n)return this;n instanceof Float32Array||(n=new Float32Array(n))}const l=this.getVerticesData(A.MatricesIndicesKind),r=this.getVerticesData(A.MatricesWeightsKind);if(!r||!l)return this;const o=this.numBoneInfluencers>4,c=o?this.getVerticesData(A.MatricesIndicesExtraKind):null,f=o?this.getVerticesData(A.MatricesWeightsExtraKind):null,u=e.getTransformMatrices(this),d=G.Zero(),_=new $,g=new $;let E=0,m;for(let S=0;S<s.length;S+=3,E+=4){let C;for(m=0;m<4;m++)C=r[E+m],C>0&&($.FromFloat32ArrayToRefScaled(u,Math.floor(l[E+m]*16),C,g),_.addToSelf(g));if(o)for(m=0;m<4;m++)C=f[E+m],C>0&&($.FromFloat32ArrayToRefScaled(u,Math.floor(c[E+m]*16),C,g),_.addToSelf(g));G.TransformCoordinatesFromFloatsToRef(i._sourcePositions[S],i._sourcePositions[S+1],i._sourcePositions[S+2],_,d),d.toArray(s,S),t&&(G.TransformNormalFromFloatsToRef(i._sourceNormals[S],i._sourceNormals[S+1],i._sourceNormals[S+2],_,d),d.toArray(n,S)),_.reset()}return this.updateVerticesData(A.PositionKind,s),t&&this.updateVerticesData(A.NormalKind,n),this}static MinMax(e){let t=null,i=null;for(const s of e){const l=s.getBoundingInfo().boundingBox;!t||!i?(t=l.minimumWorld.clone(),i=l.maximumWorld.clone()):(t.minimizeInPlace(l.minimumWorld),i.maximizeInPlace(l.maximumWorld))}return!t||!i?{min:G.Zero(),max:G.Zero()}:{min:t,max:i}}static Center(e){const t=e instanceof Array?K.MinMax(e):e;return G.Center(t.min,t.max)}static MergeMeshes(e,t=!0,i,s,n,l){return ps(K._MergeMeshesCoroutine(e,t,i,s,n,l,!1))}static async MergeMeshesAsync(e,t=!0,i,s,n,l){return await jh(K._MergeMeshesCoroutine(e,t,i,s,n,l,!0),qh())}static*_MergeMeshesCoroutine(e,t=!0,i,s,n,l,r){if(e=e.filter(Boolean),e.length===0)return null;let o;if(!i){let D=0;for(o=0;o<e.length;o++)if(D+=e[o].getTotalVertices(),D>=65536)return se.Warn("Cannot merge meshes because resulting mesh will have more than 65536 vertices. Please use allow32BitsIndices = true to use 32 bits indices"),null}const c=e[0];l&&(n=!1,e.sort((D,L)=>(D.material?.uniqueId??-1)-(L.material?.uniqueId??-1)));const f=new Array,u=new Array,d=new Array,_=e[0].sideOrientation;for(o=0;o<e.length;o++){const D=e[o];if(D.isAnInstance)return se.Warn("Cannot merge instance meshes."),null;if(_!==D.sideOrientation)return se.Warn("Cannot merge meshes with different sideOrientation values."),null;if(n||l){const L=d.reduce((H,B)=>Math.max(H,B.start+B.count),0);if(l)if(D.material){const H=D.material;if(H instanceof us){for(let B=0;B<H.subMaterials.length;B++)f.indexOf(H.subMaterials[B])<0&&f.push(H.subMaterials[B]);for(let B=0;B<D.subMeshes.length;B++)u.push(f.indexOf(H.subMaterials[D.subMeshes[B].materialIndex])),d.push({start:L+D.subMeshes[B].indexStart,count:D.subMeshes[B].indexCount})}else{f.indexOf(H)<0&&f.push(H);for(let B=0;B<D.subMeshes.length;B++)u.push(f.indexOf(H)),d.push({start:L+D.subMeshes[B].indexStart,count:D.subMeshes[B].indexCount})}}else for(let H=0;H<D.subMeshes.length;H++)u.push(0),d.push({start:L+D.subMeshes[H].indexStart,count:D.subMeshes[H].indexCount});else d.push({start:L,count:D.getTotalIndices()})}}if(l&&d.length>1){let D=0;for(let L=1;L<d.length;L++){const H=d[D],B=d[L];u[L]===u[D]&&H.start+H.count===B.start?H.count+=B.count:(D++,d[D]=B,u[D]=u[L])}d.length=D+1,u.length=D+1}const g=D=>{const L=D.computeWorldMatrix(!0);return{vertexData:Xe.ExtractFromMesh(D,!1,!1),transform:L}},{vertexData:E,transform:m}=g(e[0]);r&&(yield);const S=new Array(e.length-1);for(let D=1;D<e.length;D++)S[D-1]=g(e[D]),r&&(yield);const C=E._mergeCoroutine(m,S,i,r,!t);let p=C.next();for(;!p.done;)r&&(yield),p=C.next();const M=p.value;s||(s=new K(c.name+"_merged",c.getScene()));const R=M._applyToCoroutine(s,void 0,r);let b=R.next();for(;!b.done;)r&&(yield),b=R.next();if(s.checkCollisions=c.checkCollisions,s.sideOrientation=c.sideOrientation,t)for(o=0;o<e.length;o++)e[o].dispose();if(n||l){for(s.releaseSubMeshes(),o=0;o<d.length;)Pt.CreateFromIndices(0,d[o].start,d[o].count,s,void 0,!1),o++;for(const D of s.subMeshes)D.refreshBoundingInfo();s.computeWorldMatrix(!0)}if(l){const D=new us(c.name+"_merged",c.getScene());D.subMaterials=f;for(let L=0;L<s.subMeshes.length;L++)s.subMeshes[L].materialIndex=u[L];s.material=D}else s.material=c.material;return s}addInstance(e){e._indexInSourceMeshInstanceArray=this.instances.length,this.instances.push(e)}removeInstance(e){const t=e._indexInSourceMeshInstanceArray;if(t!=-1){if(t!==this.instances.length-1){const i=this.instances[this.instances.length-1];this.instances[t]=i,i._indexInSourceMeshInstanceArray=t}e._indexInSourceMeshInstanceArray=-1,this.instances.pop()}}_shouldConvertRHS(){return this._scene.useRightHandedSystem&&this.sideOrientation===de.CounterClockWiseSideOrientation}_getRenderingFillMode(e){const t=this.getScene();return t.forcePointsCloud?de.PointFillMode:t.forceWireframe?de.WireFrameFillMode:this.overrideRenderingFillMode??e}setMaterialByID(e){return this.setMaterialById(e)}static CreateRibbon(e,t,i,s,n,l,r,o,c){throw new Error("Import MeshBuilder to populate this function")}static CreateDisc(e,t,i,s,n,l){throw new Error("Import MeshBuilder to populate this function")}static CreateBox(e,t,i,s,n){throw new Error("Import MeshBuilder to populate this function")}static CreateSphere(e,t,i,s,n,l){throw new Error("Import MeshBuilder to populate this function")}static CreateHemisphere(e,t,i,s){throw new Error("Import MeshBuilder to populate this function")}static CreateCylinder(e,t,i,s,n,l,r,o,c){throw new Error("Import MeshBuilder to populate this function")}static CreateTorus(e,t,i,s,n,l,r){throw new Error("Import MeshBuilder to populate this function")}static CreateTorusKnot(e,t,i,s,n,l,r,o,c,f){throw new Error("Import MeshBuilder to populate this function")}static CreateLines(e,t,i,s,n){throw new Error("Import MeshBuilder to populate this function")}static CreateDashedLines(e,t,i,s,n,l,r,o){throw new Error("Import MeshBuilder to populate this function")}static CreatePolygon(e,t,i,s,n,l,r){throw new Error("Import MeshBuilder to populate this function")}static ExtrudePolygon(e,t,i,s,n,l,r,o){throw new Error("Import MeshBuilder to populate this function")}static ExtrudeShape(e,t,i,s,n,l,r,o,c,f){throw new Error("Import MeshBuilder to populate this function")}static ExtrudeShapeCustom(e,t,i,s,n,l,r,o,c,f,u,d){throw new Error("Import MeshBuilder to populate this function")}static CreateLathe(e,t,i,s,n,l,r){throw new Error("Import MeshBuilder to populate this function")}static CreatePlane(e,t,i,s,n){throw new Error("Import MeshBuilder to populate this function")}static CreateGround(e,t,i,s,n,l){throw new Error("Import MeshBuilder to populate this function")}static CreateTiledGround(e,t,i,s,n,l,r,o,c){throw new Error("Import MeshBuilder to populate this function")}static CreateGroundFromHeightMap(e,t,i,s,n,l,r,o,c,f,u){throw new Error("Import MeshBuilder to populate this function")}static CreateTube(e,t,i,s,n,l,r,o,c,f){throw new Error("Import MeshBuilder to populate this function")}static CreatePolyhedron(e,t,i){throw new Error("Import MeshBuilder to populate this function")}static CreateIcoSphere(e,t,i){throw new Error("Import MeshBuilder to populate this function")}static CreateDecal(e,t,i,s,n,l){throw new Error("Import MeshBuilder to populate this function")}static CreateCapsule(e,t,i){throw new Error("Import MeshBuilder to populate this function")}static ExtendToGoldberg(e){throw new Error("Import MeshBuilder to populate this function")}}K.FRONTSIDE=Xe.FRONTSIDE,K.BACKSIDE=Xe.BACKSIDE,K.DOUBLESIDE=Xe.DOUBLESIDE,K.DEFAULTSIDE=Xe.DEFAULTSIDE,K.NO_CAP=0,K.CAP_START=1,K.CAP_END=2,K.CAP_ALL=3,K.NO_FLIP=0,K.FLIP_TILE=1,K.ROTATE_TILE=2,K.FLIP_ROW=3,K.ROTATE_ROW=4,K.FLIP_N_ROTATE_TILE=5,K.FLIP_N_ROTATE_ROW=6,K.CENTER=0,K.LEFT=1,K.RIGHT=2,K.TOP=3,K.BOTTOM=4,K.INSTANCEDMESH_SORT_TRANSPARENT=!1,K._GroundMeshParser=(a,e)=>{throw Ee("GroundMesh")},K._GoldbergMeshParser=(a,e)=>{throw Ee("GoldbergMesh")},K._LinesMeshParser=(a,e)=>{throw Ee("LinesMesh")},K._GreasedLineMeshParser=(a,e)=>{throw Ee("GreasedLineMesh")},K._GreasedLineRibbonMeshParser=(a,e)=>{throw Ee("GreasedLineRibbonMesh")},K._TrailMeshParser=(a,e)=>{throw Ee("TrailMesh")},K._GaussianSplattingMeshParser=(a,e)=>{throw Ee("GaussianSplattingMesh")},K._GaussianSplattingPartProxyMeshParser=(a,e)=>{throw Ee("GaussianSplattingPartProxyMesh")},K._GaussianSplattingCompoundMeshParser=(a,e)=>{throw Ee("GaussianSplattingCompoundMesh")},(Xl=K.prototype).registerInstancedBuffer??(Xl.registerInstancedBuffer=Ge("Mesh","registerInstancedBuffer")),(Wl=K.prototype).simplify??(Wl.simplify=Ge("Mesh","simplify")),(zl=K.prototype).thinInstanceAdd??(zl.thinInstanceAdd=Ge("Mesh","thinInstanceAdd")),(Yl=K.prototype).thinInstanceAddSelf??(Yl.thinInstanceAddSelf=Ge("Mesh","thinInstanceAddSelf")),(Kl=K.prototype).thinInstanceRegisterAttribute??(Kl.thinInstanceRegisterAttribute=Ge("Mesh","thinInstanceRegisterAttribute")),(Ql=K.prototype).thinInstanceSetMatrixAt??(Ql.thinInstanceSetMatrixAt=Ge("Mesh","thinInstanceSetMatrixAt")),(ql=K.prototype).thinInstanceSetAttributeAt??(ql.thinInstanceSetAttributeAt=Ge("Mesh","thinInstanceSetAttributeAt")),(jl=K.prototype).thinInstanceSetBuffer??(jl.thinInstanceSetBuffer=Ge("Mesh","thinInstanceSetBuffer")),(Zl=K.prototype).thinInstanceGetWorldMatrices??(Zl.thinInstanceGetWorldMatrices=Ge("Mesh","thinInstanceGetWorldMatrices")),(Jl=K.prototype).thinInstanceBufferUpdated??(Jl.thinInstanceBufferUpdated=Ge("Mesh","thinInstanceBufferUpdated")),($l=K.prototype).thinInstancePartialBufferUpdate??($l.thinInstancePartialBufferUpdate=Ge("Mesh","thinInstancePartialBufferUpdate")),(ec=K.prototype).thinInstanceRefreshBoundingInfo??(ec.thinInstanceRefreshBoundingInfo=Ge("Mesh","thinInstanceRefreshBoundingInfo")),(tc=K.prototype).getEmittedParticleSystems??(tc.getEmittedParticleSystems=Ge("Mesh","getEmittedParticleSystems")),(ic=K.prototype).getHierarchyEmittedParticleSystems??(ic.getHierarchyEmittedParticleSystems=Ge("Mesh","getHierarchyEmittedParticleSystems")),Object.getOwnPropertyDescriptor(K.prototype,"edgesShareWithInstances")||Object.defineProperty(K.prototype,"edgesShareWithInstances",we("Mesh","edgesShareWithInstances")),Object.getOwnPropertyDescriptor(K.prototype,"thinInstanceEnablePicking")||Object.defineProperty(K.prototype,"thinInstanceEnablePicking",we("Mesh","thinInstanceEnablePicking")),Object.getOwnPropertyDescriptor(K.prototype,"thinInstanceAllowAutomaticStaticBufferRecreation")||Object.defineProperty(K.prototype,"thinInstanceAllowAutomaticStaticBufferRecreation",we("Mesh","thinInstanceAllowAutomaticStaticBufferRecreation")),Object.getOwnPropertyDescriptor(K.prototype,"thinInstanceCount")||Object.defineProperty(K.prototype,"thinInstanceCount",we("Mesh","thinInstanceCount"));let rc=(()=>{var a;let e,t=[],i=[],s,n=[],l=[];return a=class{get influence(){return this._influence}set influence(o){if(this._influence===o)return;const c=this._influence;this._influence=o,this.onInfluenceChanged.hasObservers()&&this.onInfluenceChanged.notifyObservers(c===0||o===0)}get animationPropertiesOverride(){return!this._animationPropertiesOverride&&this._scene?this._scene.animationPropertiesOverride:this._animationPropertiesOverride}set animationPropertiesOverride(o){this._animationPropertiesOverride=o}constructor(o,c=0,f=null,u=null){this.name=o,this.animations=[],this._positions=null,this._normals=null,this._tangents=null,this._uvs=null,this._uv2s=null,this._colors=null,this._uniqueId=0,this.onInfluenceChanged=new ue,this._onDataLayoutChanged=new ue,this.id=v(this,t,void 0),this.morphTargetManager=(v(this,i),v(this,n,null)),this._animationPropertiesOverride=(v(this,l),null),this.id=o,this.morphTargetManager=u,this._scene=f||bt.LastCreatedScene,this.influence=c,this._scene&&(this._uniqueId=this._scene.getUniqueId())}get uniqueId(){return this._uniqueId}get hasPositions(){return!!this._positions}get hasNormals(){return!!this._normals}get hasTangents(){return!!this._tangents}get hasUVs(){return!!this._uvs}get hasUV2s(){return!!this._uv2s}get hasColors(){return!!this._colors}get vertexCount(){return this._positions?this._positions.length/3:this._normals?this._normals.length/3:this._tangents?this._tangents.length/3:this._uvs?this._uvs.length/2:this._uv2s?this._uv2s.length/2:this._colors?this._colors.length/4:0}setPositions(o){const c=this.hasPositions;this._positions=o,c!==this.hasPositions&&this._onDataLayoutChanged.notifyObservers(void 0)}getPositions(){return this._positions}setNormals(o){const c=this.hasNormals;this._normals=o,c!==this.hasNormals&&this._onDataLayoutChanged.notifyObservers(void 0)}getNormals(){return this._normals}setTangents(o){const c=this.hasTangents;this._tangents=o,c!==this.hasTangents&&this._onDataLayoutChanged.notifyObservers(void 0)}getTangents(){return this._tangents}setUVs(o){const c=this.hasUVs;this._uvs=o,c!==this.hasUVs&&this._onDataLayoutChanged.notifyObservers(void 0)}getUVs(){return this._uvs}setUV2s(o){const c=this.hasUV2s;this._uv2s=o,c!==this.hasUV2s&&this._onDataLayoutChanged.notifyObservers(void 0)}getUV2s(){return this._uv2s}setColors(o){const c=this.hasColors;this._colors=o,c!==this.hasColors&&this._onDataLayoutChanged.notifyObservers(void 0)}getColors(){return this._colors}clone(){const o=Ze.Clone(()=>new a(this.name,this.influence,this._scene,this.morphTargetManager),this);return o._positions=this._positions,o._normals=this._normals,o._tangents=this._tangents,o._uvs=this._uvs,o._uv2s=this._uv2s,o._colors=this._colors,o}serialize(){const o={};return o.name=this.name,o.influence=this.influence,this.id!=null&&(o.id=this.id),o.uniqueId=this.uniqueId,o.positions=Array.prototype.slice.call(this.getPositions()),this.hasNormals&&(o.normals=Array.prototype.slice.call(this.getNormals())),this.hasTangents&&(o.tangents=Array.prototype.slice.call(this.getTangents())),this.hasUVs&&(o.uvs=Array.prototype.slice.call(this.getUVs())),this.hasUV2s&&(o.uv2s=Array.prototype.slice.call(this.getUV2s())),this.hasColors&&(o.colors=Array.prototype.slice.call(this.getColors())),Ze.AppendSerializedAnimations(this,o),o}getClassName(){return"MorphTarget"}static Parse(o,c,f=null){const u=new a(o.name,o.influence,c,f);if(u.setPositions(o.positions),o.id!=null&&(u.id=o.id),o.normals&&u.setNormals(o.normals),o.tangents&&u.setTangents(o.tangents),o.uvs&&u.setUVs(o.uvs),o.uv2s&&u.setUV2s(o.uv2s),o.colors&&u.setColors(o.colors),o.animations){for(let d=0;d<o.animations.length;d++){const _=o.animations[d],g=Ji("BABYLON.Animation");g&&u.animations.push(g.Parse(_))}o.autoAnimate&&c&&c.beginAnimation(u,o.autoAnimateFrom,o.autoAnimateTo,o.autoAnimateLoop,o.autoAnimateSpeed||1)}return u}static FromMesh(o,c,f){c||(c=o.name);const u=new a(c,f,o.getScene(),o.morphTargetManager);return u.setPositions(o.getVerticesData(A.PositionKind)),o.isVerticesDataPresent(A.NormalKind)&&u.setNormals(o.getVerticesData(A.NormalKind)),o.isVerticesDataPresent(A.TangentKind)&&u.setTangents(o.getVerticesData(A.TangentKind)),o.isVerticesDataPresent(A.UVKind)&&u.setUVs(o.getVerticesData(A.UVKind)),o.isVerticesDataPresent(A.UV2Kind)&&u.setUV2s(o.getVerticesData(A.UV2Kind)),o.isVerticesDataPresent(A.ColorKind)&&u.setColors(o.getVerticesData(A.ColorKind)),u}},(()=>{const r=typeof Symbol=="function"&&Symbol.metadata?Object.create(null):void 0;e=[k()],s=[k()],O(null,null,e,{kind:"field",name:"id",static:!1,private:!1,access:{has:o=>"id"in o,get:o=>o.id,set:(o,c)=>{o.id=c}},metadata:r},t,i),O(null,null,s,{kind:"field",name:"morphTargetManager",static:!1,private:!1,access:{has:o=>"morphTargetManager"in o,get:o=>o.morphTargetManager,set:(o,c)=>{o.morphTargetManager=c}},metadata:r},n,l),r&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:r})})(),a})();class Er extends ge{get depth(){return this._depth}constructor(e,t,i,s,n,l,r=!0,o=!1,c=ge.TRILINEAR_SAMPLINGMODE,f=0,u,d){super(null,l,!r,o),this.format=n,this._texture=l.getEngine().createRawTexture2DArray(e,t,i,s,n,r,o,c,null,f,u??0,d),this._depth=s,this.is2DArray=!0}update(e){this.updateMipLevel(e,0)}updateMipLevel(e,t){this._texture&&this._getEngine().updateRawTexture2DArray(this._texture,e,this._texture.format,this._texture.invertY,null,this._texture.type,t)}static CreateRGBATexture(e,t,i,s,n,l=!0,r=!1,o=3,c=0){return new Er(e,t,i,s,5,n,l,r,o,c)}}class dt{set areUpdatesFrozen(e){e?this._blockCounter++:(this._blockCounter--,this._blockCounter<=0&&(this._blockCounter=0,this._syncActiveTargets(this._forceUpdateWhenUnfrozen),this._forceUpdateWhenUnfrozen=!1))}get areUpdatesFrozen(){return this._blockCounter>0}constructor(e=null,t){if(this.meshName=t,this._targets=new Array,this._targetInfluenceChangedObservers=new Array,this._targetDataLayoutChangedObservers=new Array,this._activeTargets=new gl(16),this._supportsPositions=!1,this._supportsNormals=!1,this._supportsTangents=!1,this._supportsUVs=!1,this._supportsUV2s=!1,this._supportsColors=!1,this._vertexCount=0,this._uniqueId=0,this._tempInfluences=new Array,this._canUseTextureForTargets=!1,this._blockCounter=0,this._mustSynchronize=!0,this._forceUpdateWhenUnfrozen=!1,this._textureVertexStride=0,this._textureWidth=0,this._textureHeight=1,this._parentContainer=null,this.optimizeInfluencers=!0,this.enablePositionMorphing=!0,this.enableNormalMorphing=!0,this.enableTangentMorphing=!0,this.enableUVMorphing=!0,this.enableUV2Morphing=!0,this.enableColorMorphing=!0,this._numMaxInfluencers=0,this._useTextureToStoreTargets=!0,this.metadata=null,this._influencesAreDirty=!1,this._needUpdateInfluences=!1,e||(e=bt.LastCreatedScene),this._scene=e,this._scene){this._scene.addMorphTargetManager(this),this._uniqueId=this._scene.getUniqueId();const i=this._scene.getEngine().getCaps();this._canUseTextureForTargets=i.canUseGLVertexID&&i.textureFloat&&i.maxVertexTextureImageUnits>0&&i.texture2DArrayMaxLayerCount>1}}get numMaxInfluencers(){return dt.ConstantTargetCountForTextureMode>0&&this.isUsingTextureForTargets?dt.ConstantTargetCountForTextureMode:this._numMaxInfluencers}set numMaxInfluencers(e){this._numMaxInfluencers!==e&&(this._numMaxInfluencers=e,this._mustSynchronize=!0,this._syncActiveTargets())}get uniqueId(){return this._uniqueId}get vertexCount(){return this._vertexCount}get supportsPositions(){return this._supportsPositions&&this.enablePositionMorphing}get supportsNormals(){return this._supportsNormals&&this.enableNormalMorphing}get supportsTangents(){return this._supportsTangents&&this.enableTangentMorphing}get supportsUVs(){return this._supportsUVs&&this.enableUVMorphing}get supportsUV2s(){return this._supportsUV2s&&this.enableUV2Morphing}get supportsColors(){return this._supportsColors&&this.enableColorMorphing}get hasPositions(){return this._supportsPositions}get hasNormals(){return this._supportsNormals}get hasTangents(){return this._supportsTangents}get hasUVs(){return this._supportsUVs}get hasUV2s(){return this._supportsUV2s}get hasColors(){return this._supportsColors}get numTargets(){return this._targets.length}get numInfluencers(){return this._influencesAreDirty&&this._syncActiveTargets(),this._activeTargets.length}get influences(){return this._influencesAreDirty&&this._syncActiveTargets(),this._influences}get useTextureToStoreTargets(){return this._useTextureToStoreTargets}set useTextureToStoreTargets(e){this._useTextureToStoreTargets!==e&&(this._useTextureToStoreTargets=e,this._mustSynchronize=!0,this._syncActiveTargets())}get isUsingTextureForTargets(){return dt.EnableTextureStorage&&this.useTextureToStoreTargets&&this._canUseTextureForTargets&&!this._scene?.getEngine().getCaps().disableMorphTargetTexture}getActiveTarget(e){return this._influencesAreDirty&&this._syncActiveTargets(),this._activeTargets.data[e]}getTarget(e){return this._targets[e]}getTargetByName(e){for(const t of this._targets)if(t.name===e)return t;return null}addTarget(e){this._targets.push(e),this._targetInfluenceChangedObservers.push(e.onInfluenceChanged.add(t=>{this.areUpdatesFrozen&&t&&(this._forceUpdateWhenUnfrozen=!0),this._influencesAreDirty=!0,this._needUpdateInfluences=this._needUpdateInfluences||t})),this._targetDataLayoutChangedObservers.push(e._onDataLayoutChanged.add(()=>{this._mustSynchronize=!0,this._syncActiveTargets()})),this._mustSynchronize=!0,this._syncActiveTargets()}removeTarget(e){const t=this._targets.indexOf(e);t>=0&&(this._targets.splice(t,1),e.onInfluenceChanged.remove(this._targetInfluenceChangedObservers.splice(t,1)[0]),e._onDataLayoutChanged.remove(this._targetDataLayoutChangedObservers.splice(t,1)[0]),this._mustSynchronize=!0,this._syncActiveTargets()),this._scene&&this._scene.stopAnimation(e)}_bind(e){this._influencesAreDirty&&this._syncActiveTargets(),e.setFloat3("morphTargetTextureInfo",this._textureVertexStride,this._textureWidth,this._textureHeight),e.setFloatArray("morphTargetTextureIndices",this._morphTargetTextureIndices),e.setTexture("morphTargets",this._targetStoreTexture),e.setFloat("morphTargetCount",this.numInfluencers)}clone(){const e=new dt(this._scene);e.areUpdatesFrozen=!0;for(const t of this._targets)e.addTarget(t.clone());return e.areUpdatesFrozen=!1,e.enablePositionMorphing=this.enablePositionMorphing,e.enableNormalMorphing=this.enableNormalMorphing,e.enableTangentMorphing=this.enableTangentMorphing,e.enableUVMorphing=this.enableUVMorphing,e.enableUV2Morphing=this.enableUV2Morphing,e.enableColorMorphing=this.enableColorMorphing,e.metadata=this.metadata,e}serialize(){const e={};e.id=this.uniqueId,e.meshName=this.meshName,e.targets=[];for(const t of this._targets)e.targets.push(t.serialize());return this.metadata&&(e.metadata=this.metadata),e}_syncActiveTargets(e=!1){if(this.areUpdatesFrozen)return;e=e||this._needUpdateInfluences,this._needUpdateInfluences=!1,this._influencesAreDirty=!1;const t=!!this._targetStoreTexture,i=this.isUsingTextureForTargets;(this._mustSynchronize||t!==i)&&(this._mustSynchronize=!1,this.synchronize());let s=0;this._activeTargets.reset(),(!this._morphTargetTextureIndices||this._morphTargetTextureIndices.length!==this._targets.length)&&(this._morphTargetTextureIndices=new Float32Array(this._targets.length));let n=-1;for(const l of this._targets)if(n++,!(l.influence===0&&this.optimizeInfluencers)){if(this._activeTargets.length>=dt.MaxActiveMorphTargetsInVertexAttributeMode&&!this.isUsingTextureForTargets)break;this._activeTargets.push(l),this._morphTargetTextureIndices[s]=n,this._tempInfluences[s++]=l.influence}this._morphTargetTextureIndices.length!==s&&(this._morphTargetTextureIndices=this._morphTargetTextureIndices.slice(0,s)),(!this._influences||this._influences.length!==s)&&(this._influences=new Float32Array(s));for(let l=0;l<s;l++)this._influences[l]=this._tempInfluences[l];if(e&&this._scene)for(const l of this._scene.meshes)l.morphTargetManager===this&&(i?l._markSubMeshesAsAttributesDirty():l._syncGeometryWithMorphTargetManager())}synchronize(){if(!this._scene||this.areUpdatesFrozen)return;const e=this._scene.getEngine();this._supportsPositions=!0,this._supportsNormals=!0,this._supportsTangents=!0,this._supportsUVs=!0,this._supportsUV2s=!0,this._supportsColors=!0,this._vertexCount=0,this._targetStoreTexture?.dispose(),this._targetStoreTexture=null,this.isUsingTextureForTargets&&this._targets.length>e.getCaps().texture2DArrayMaxLayerCount&&(this.useTextureToStoreTargets=!1);for(const t of this._targets){this._supportsPositions=this._supportsPositions&&t.hasPositions,this._supportsNormals=this._supportsNormals&&t.hasNormals,this._supportsTangents=this._supportsTangents&&t.hasTangents,this._supportsUVs=this._supportsUVs&&t.hasUVs,this._supportsUV2s=this._supportsUV2s&&t.hasUV2s,this._supportsColors=this._supportsColors&&t.hasColors;const i=t.vertexCount;if(this._vertexCount===0)this._vertexCount=i;else if(this._vertexCount!==i){se.Error(`Incompatible target. Targets must all have the same vertices count. Current vertex count: ${this._vertexCount}, vertex count for target "${t.name}": ${i}`);return}}if(this.isUsingTextureForTargets){this._textureVertexStride=0,this._supportsPositions&&this._textureVertexStride++,this._supportsNormals&&this._textureVertexStride++,this._supportsTangents&&this._textureVertexStride++,this._supportsUVs&&this._textureVertexStride++,this._supportsUV2s&&this._textureVertexStride++,this._supportsColors&&this._textureVertexStride++,this._textureWidth=this._vertexCount*this._textureVertexStride||1,this._textureHeight=1;const t=e.getCaps().maxTextureSize;this._textureWidth>t&&(this._textureHeight=Math.ceil(this._textureWidth/t),this._textureWidth=t);const i=this._targets.length,s=new Float32Array(i*this._textureWidth*this._textureHeight*4);let n;for(let l=0;l<i;l++){const r=this._targets[l],o=r.getPositions(),c=r.getNormals(),f=r.getUVs(),u=r.getTangents(),d=r.getUV2s(),_=r.getColors();n=l*this._textureWidth*this._textureHeight*4;for(let g=0;g<this._vertexCount;g++)this._supportsPositions&&o&&(s[n]=o[g*3],s[n+1]=o[g*3+1],s[n+2]=o[g*3+2],n+=4),this._supportsNormals&&c&&(s[n]=c[g*3],s[n+1]=c[g*3+1],s[n+2]=c[g*3+2],n+=4),this._supportsUVs&&f&&(s[n]=f[g*2],s[n+1]=f[g*2+1],n+=4),this._supportsTangents&&u&&(s[n]=u[g*3],s[n+1]=u[g*3+1],s[n+2]=u[g*3+2],n+=4),this._supportsUV2s&&d&&(s[n]=d[g*2],s[n+1]=d[g*2+1],n+=4),this._supportsColors&&_&&(s[n]=_[g*4],s[n+1]=_[g*4+1],s[n+2]=_[g*4+2],s[n+3]=_[g*4+3],n+=4)}this._targetStoreTexture=Er.CreateRGBATexture(s,this._textureWidth,this._textureHeight,i,this._scene,!1,!1,1,1),this._targetStoreTexture.name=`Morph texture_${this.uniqueId}`}for(const t of this._scene.meshes)t.morphTargetManager===this&&t._syncGeometryWithMorphTargetManager()}dispose(){if(this._targetStoreTexture&&this._targetStoreTexture.dispose(),this._targetStoreTexture=null,this.metadata=null,this._scene){if(this._scene.removeMorphTargetManager(this),this._parentContainer){const e=this._parentContainer.morphTargetManagers.indexOf(this);e>-1&&this._parentContainer.morphTargetManagers.splice(e,1),this._parentContainer=null}for(const e of this._targets)this._scene.stopAnimation(e)}}static Parse(e,t){const i=new dt(t);for(const s of e.targets)i.addTarget(rc.Parse(s,t,i));return e.metadata&&(i.metadata=e.metadata),i}}dt.EnableTextureStorage=!0,dt.MaxActiveMorphTargetsInVertexAttributeMode=8,dt.ConstantTargetCountForTextureMode=0;class es extends le{constructor(e,t){super(e,t.getScene()),this._indexInSourceMeshInstanceArray=-1,this._distanceToCamera=0,t.addInstance(this),this._sourceMesh=t,this._unIndexed=t._unIndexed,this.position.copyFrom(t.position),this.rotation.copyFrom(t.rotation),this.scaling.copyFrom(t.scaling),t.rotationQuaternion&&(this.rotationQuaternion=t.rotationQuaternion.clone()),this.animations=t.animations.slice();for(const i of t.getAnimationRanges())i!=null&&this.createAnimationRange(i.name,i.from,i.to);if(this.infiniteDistance=t.infiniteDistance,this.setPivotMatrix(t.getPivotMatrix()),!t.skeleton&&!t.morphTargetManager&&t.hasBoundingInfo){const i=t.getBoundingInfo();this.buildBoundingInfo(i.minimum,i.maximum)}else this.refreshBoundingInfo(!0,!0);this._syncSubMeshes()}getClassName(){return"InstancedMesh"}get lightSources(){return this._sourceMesh._lightSources}_resyncLightSources(){}_resyncLightSource(){}_removeLightSource(){}get receiveShadows(){return this._sourceMesh.receiveShadows}set receiveShadows(e){this._sourceMesh?.receiveShadows!==e&&se.Warn("Setting receiveShadows on an instanced mesh has no effect")}get material(){return this._sourceMesh.material}set material(e){this._sourceMesh?.material!==e&&se.Warn("Setting material on an instanced mesh has no effect")}get visibility(){return this._sourceMesh.visibility}set visibility(e){this._sourceMesh?.visibility!==e&&se.Warn("Setting visibility on an instanced mesh has no effect")}get skeleton(){return this._sourceMesh.skeleton}set skeleton(e){this._sourceMesh?.skeleton!==e&&se.Warn("Setting skeleton on an instanced mesh has no effect")}get renderingGroupId(){return this._sourceMesh.renderingGroupId}set renderingGroupId(e){!this._sourceMesh||e===this._sourceMesh.renderingGroupId||se.Warn("Note - setting renderingGroupId of an instanced mesh has no effect on the scene")}get meshBlendingTag(){return this._sourceMesh.meshBlendingTag}set meshBlendingTag(e){!this._sourceMesh||e===this._sourceMesh.meshBlendingTag||se.Warn("Setting meshBlendingTag on an instanced mesh has no effect")}getTotalVertices(){return this._sourceMesh?this._sourceMesh.getTotalVertices():0}getTotalIndices(){return this._sourceMesh.getTotalIndices()}get sourceMesh(){return this._sourceMesh}get geometry(){return this._sourceMesh._geometry}createInstance(e){return this._sourceMesh.createInstance(e)}isReady(e=!1){return this._sourceMesh.isReady(e,!0)}getVerticesData(e,t,i){return this._sourceMesh.getVerticesData(e,t,i)}copyVerticesData(e,t){this._sourceMesh.copyVerticesData(e,t)}getVertexBuffer(e,t){return this._sourceMesh.getVertexBuffer(e,t)}setVerticesData(e,t,i,s){return this.sourceMesh&&this.sourceMesh.setVerticesData(e,t,i,s),this.sourceMesh}updateVerticesData(e,t,i,s){return this.sourceMesh&&this.sourceMesh.updateVerticesData(e,t,i,s),this.sourceMesh}setIndices(e,t=null){return this.sourceMesh&&this.sourceMesh.setIndices(e,t),this.sourceMesh}isVerticesDataPresent(e){return this._sourceMesh.isVerticesDataPresent(e)}getIndices(){return this._sourceMesh.getIndices()}get _positions(){return this._sourceMesh._positions}refreshBoundingInfo(e=!1,t=!1){if(this.hasBoundingInfo&&this.getBoundingInfo().isLocked)return this;let i;typeof e=="object"?i=e:i={applySkeleton:e,applyMorph:t};const s=this._sourceMesh.geometry?this._sourceMesh.geometry.boundingBias:null;return this._refreshBoundingInfo(this._sourceMesh._getData(i,null,A.PositionKind),s),this}_preActivate(){return this._currentLOD&&this._currentLOD._preActivate(),this}_activate(e,t){if(super._activate(e,t),this._sourceMesh.subMeshes||se.Warn("Instances should only be created for meshes with geometry."),this._currentLOD){if(this._currentLOD._getWorldMatrixDeterminant()>=0!=this._getWorldMatrixDeterminant()>=0)return this._internalAbstractMeshDataInfo._actAsRegularMesh=!0,!0;if(this._internalAbstractMeshDataInfo._actAsRegularMesh=!1,this._currentLOD._registerInstanceForRenderId(this,e),t){if(!this._currentLOD._internalAbstractMeshDataInfo._isActiveIntermediate)return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstancesIntermediate=!0,!0}else if(!this._currentLOD._internalAbstractMeshDataInfo._isActive)return this._currentLOD._internalAbstractMeshDataInfo._onlyForInstances=!0,!0}return!1}_postActivate(){this._sourceMesh.edgesShareWithInstances&&this._sourceMesh._edgesRenderer&&this._sourceMesh._edgesRenderer.isEnabled&&this._sourceMesh._renderingGroup?(this._sourceMesh._renderingGroup._edgesRenderers.pushNoDuplicate(this._sourceMesh._edgesRenderer),this._sourceMesh._edgesRenderer.customInstances.push(this.getWorldMatrix())):this._edgesRenderer&&this._edgesRenderer.isEnabled&&this._sourceMesh._renderingGroup&&this._sourceMesh._renderingGroup._edgesRenderers.push(this._edgesRenderer)}getWorldMatrix(){if(this._currentLOD&&this._currentLOD!==this._sourceMesh&&this._currentLOD.billboardMode!==Je.BILLBOARDMODE_NONE&&this._currentLOD._masterMesh!==this){this._billboardWorldMatrix||(this._billboardWorldMatrix=new $);const e=this._currentLOD._masterMesh;return this._currentLOD._masterMesh=this,te.Vector3[7].copyFrom(this._currentLOD.position),this._currentLOD.position.set(0,0,0),this._billboardWorldMatrix.copyFrom(this._currentLOD.computeWorldMatrix(!0)),this._currentLOD.position.copyFrom(te.Vector3[7]),this._currentLOD._masterMesh=e,this._billboardWorldMatrix}return super.getWorldMatrix()}get isAnInstance(){return!0}getLOD(e){if(!e)return this;const t=this.sourceMesh.getLODLevels();if(!t||t.length===0)this._currentLOD=this.sourceMesh;else{const i=this.getBoundingInfo();this._currentLOD=this.sourceMesh.getLOD(e,i.boundingSphere)}return this._currentLOD}_preActivateForIntermediateRendering(e){return this.sourceMesh._preActivateForIntermediateRendering(e)}_syncSubMeshes(){if(this.releaseSubMeshes(),this._sourceMesh.subMeshes)for(let e=0;e<this._sourceMesh.subMeshes.length;e++)this._sourceMesh.subMeshes[e].clone(this,this._sourceMesh);return this}_generatePointsArray(){return this._sourceMesh._generatePointsArray()}_updateBoundingInfo(){return this.hasBoundingInfo?this.getBoundingInfo().update(this.worldMatrixFromCache):this.buildBoundingInfo(this.absolutePosition,this.absolutePosition,this.worldMatrixFromCache),this._updateSubMeshesBoundingInfo(this.worldMatrixFromCache),this}clone(e,t=null,i,s){const n=(s||this._sourceMesh).createInstance(e);if(ds.DeepCopy(this,n,["name","subMeshes","uniqueId","parent","lightSources","receiveShadows","material","visibility","skeleton","sourceMesh","isAnInstance","facetNb","isFacetDataEnabled","isBlocked","useBones","hasInstances","collider","edgesRenderer","forward","up","right","absolutePosition","absoluteScaling","absoluteRotationQuaternion","isWorldMatrixFrozen","nonUniformScaling","behaviors","worldMatrixFromCache","hasThinInstances","hasBoundingInfo","geometry"],[]),t&&(n.parent=t),!i)for(let l=0;l<this.getScene().meshes.length;l++){const r=this.getScene().meshes[l];r.parent===this&&r.clone(r.name,n)}return n.computeWorldMatrix(!0),this.onClonedObservable.notifyObservers(n),n}dispose(e,t=!1){this._sourceMesh.removeInstance(this),super.dispose(e,t)}_serializeAsParent(e){super._serializeAsParent(e),e.parentId=this._sourceMesh.uniqueId,e.parentInstanceIndex=this._indexInSourceMeshInstanceArray}instantiateHierarchy(e=null,t,i){const s=this.clone("Clone of "+(this.name||this.id),e||this.parent,!0,t&&t.newSourcedMesh);s&&i&&i(this,s);for(const n of this.getChildTransformNodes(!0))n.instantiateHierarchy(s,t,i);return s}}let ac=!1;function cd(){ac||(ac=!0,K._instancedMeshFactory=(a,e)=>{const t=new es(a,e);if(e.instancedBuffers){t.instancedBuffers={};for(const i in e.instancedBuffers)t.instancedBuffers[i]=e.instancedBuffers[i]}return t},K.prototype.registerInstancedBuffer=function(a,e){if(this._userInstancedBuffersStorage?.vertexBuffers[a]?.dispose(),this._userInstancedBuffersStorage?.renderPasses)for(const t in this._userInstancedBuffersStorage.renderPasses){const i=this._userInstancedBuffersStorage.renderPasses[t];i[a]?.dispose(),delete i[a]}if(!this.instancedBuffers){this.instancedBuffers={};for(const t of this.instances)t.instancedBuffers={}}this._userInstancedBuffersStorage||(this._userInstancedBuffersStorage={data:{},vertexBuffers:{},strides:{},sizes:{},vertexArrayObjects:this.getEngine().getCaps().vertexArrayObject?{}:void 0}),this.instancedBuffers[a]=null,this._userInstancedBuffersStorage.strides[a]=e,this._userInstancedBuffersStorage.sizes[a]=e*32,this._userInstancedBuffersStorage.data[a]=new Float32Array(this._userInstancedBuffersStorage.sizes[a]),this._userInstancedBuffersStorage.vertexBuffers[a]=this._instanceDataStorage.useMonoDataStorageRenderPass?new A(this.getEngine(),this._userInstancedBuffersStorage.data[a],a,!0,!1,e,!0):null;for(const t of this.instances)t.instancedBuffers[a]=null;this._invalidateInstanceVertexArrayObject(),this._invalidateVertexBufferBindings(),this._markSubMeshesAsAttributesDirty()},K.prototype._processInstancedBuffers=function(a,e){const t=a?a.length:0,i=!this._instanceDataStorage.useMonoDataStorageRenderPass;let s;if(i){const l=this._instanceDataStorage.engine.currentRenderPassId;this._userInstancedBuffersStorage.renderPasses||(this._userInstancedBuffersStorage.renderPasses={}),this._userInstancedBuffersStorage.renderPasses[l]||(this._userInstancedBuffersStorage.renderPasses[l]={}),s=this._userInstancedBuffersStorage.renderPasses[l]}let n=!1;for(const l in this.instancedBuffers){let r=this._userInstancedBuffersStorage.sizes[l];const o=this._userInstancedBuffersStorage.strides[l],c=(t+1)*o;for(;r<c;)r*=2;this._userInstancedBuffersStorage.data[l].length!=r&&(this._userInstancedBuffersStorage.data[l]=new Float32Array(r),this._userInstancedBuffersStorage.sizes[l]=r,!i&&this._userInstancedBuffersStorage.vertexBuffers[l]&&(this._userInstancedBuffersStorage.vertexBuffers[l].dispose(),this._userInstancedBuffersStorage.vertexBuffers[l]=null));const f=this._userInstancedBuffersStorage.data[l];let u=0;if(e){const d=this.instancedBuffers[l]??0;d.toArray?d.toArray(f,u):d.copyToArray?d.copyToArray(f,u):f[u]=d,u+=o}for(let d=0;d<t;d++){const g=a[d].instancedBuffers[l]??0;g.toArray?g.toArray(f,u):g.copyToArray?g.copyToArray(f,u):f[u]=g,u+=o}if(s){const d=s[l],_=d?.getBuffer();!d||!_||_.capacity<u*Float32Array.BYTES_PER_ELEMENT?(d?.dispose(),s[l]=new A(this.getEngine(),f,l,!0,!1,o,!0),n=!0):d.getWrapperBuffer().updateDirectly(f,0,u/o)}else this._userInstancedBuffersStorage.vertexBuffers[l]?this._userInstancedBuffersStorage.vertexBuffers[l].updateDirectly(f,0):(this._userInstancedBuffersStorage.vertexBuffers[l]=new A(this.getEngine(),this._userInstancedBuffersStorage.data[l],l,!0,!1,o,!0),n=!0)}n&&(this._invalidateInstanceVertexArrayObject(),this._invalidateVertexBufferBindings())},K.prototype._invalidateInstanceVertexArrayObject=function(){if(!(!this._userInstancedBuffersStorage||this._userInstancedBuffersStorage.vertexArrayObjects===void 0)){for(const a in this._userInstancedBuffersStorage.vertexArrayObjects)this.getEngine().releaseVertexArrayObject(this._userInstancedBuffersStorage.vertexArrayObjects[a]);this._userInstancedBuffersStorage.vertexArrayObjects={}}},K.prototype._disposeInstanceSpecificData=function(){for(const a in this._instanceDataStorage.renderPasses)this._instanceDataStorage.renderPasses[a].instancesBuffer?.dispose();for(this._instanceDataStorage.renderPasses={},this._instanceDataStorage.dataStorageRenderPass?.instancesBuffer?.dispose();this.instances.length;)this.instances[0].dispose();for(const a in this.instancedBuffers)this._userInstancedBuffersStorage.vertexBuffers[a]&&this._userInstancedBuffersStorage.vertexBuffers[a].dispose();this._invalidateInstanceVertexArrayObject(),this.instancedBuffers={}},pl("BABYLON.InstancedMesh",es))}let ts=(()=>{var a,e;let t=kt,i=[],s,n=[],l=[],r,o=[],c=[],f,u=[],d=[],_,g=[],E=[],m,S,C,p,M=[],R=[],b,D=[],L=[],H,B=[],F=[],j,ce=[],Ce=[],Le,Pe=[],De=[],Ne,be=[],ne=[];return a=class extends t{get range(){return this._range}set range(x){this._range=x,this._inverseSquaredRange=1/(this.range*this.range)}get intensityMode(){return this._intensityMode}set intensityMode(x){this._intensityMode=x,this._computePhotometricScale()}get radius(){return this._radius}set radius(x){this._radius=x,this._computePhotometricScale()}get renderPriority(){return X(this,e,"f")}set renderPriority(x){W(this,e,x,"f")}get shadowEnabled(){return this._shadowEnabled}set shadowEnabled(x){this._shadowEnabled!==x&&(this._shadowEnabled=x,this._markMeshesAsLightDirty())}get includedOnlyMeshes(){return this._includedOnlyMeshes}set includedOnlyMeshes(x){this._includedOnlyMeshes=x,this._hookArrayForIncludedOnly(x)}get excludedMeshes(){return this._excludedMeshes}set excludedMeshes(x){this._excludedMeshes=x,this._hookArrayForExcluded(x)}get excludeWithLayerMask(){return this._excludeWithLayerMask}set excludeWithLayerMask(x){this._excludeWithLayerMask=x,this._resyncMeshes()}get includeOnlyWithLayerMask(){return this._includeOnlyWithLayerMask}set includeOnlyWithLayerMask(x){this._includeOnlyWithLayerMask=x,this._resyncMeshes()}get lightmapMode(){return this._lightmapMode}set lightmapMode(x){this._lightmapMode!==x&&(this._lightmapMode=x,this._markMeshesAsLightDirty())}getViewMatrix(x){return null}getProjectionMatrix(x,P){return null}constructor(x,P,q){super(x,P,!1),this.diffuse=(v(this,i),v(this,n,new oe(1,1,1))),this.specular=(v(this,l),v(this,o,new oe(1,1,1))),this.falloffType=(v(this,c),v(this,u,a.FALLOFF_DEFAULT)),this.intensity=(v(this,d),v(this,g,1)),this._range=(v(this,E),Number.MAX_VALUE),this._inverseSquaredRange=0,this._photometricScale=1,this._intensityMode=a.INTENSITYMODE_AUTOMATIC,this._radius=1e-5,this._renderPriority=v(this,M,void 0),e.set(this,(v(this,R),v(this,D,0))),this._shadowEnabled=(v(this,L),v(this,B,!0)),this._includedOnlyMeshes=v(this,F),this._excludeWithLayerMask=v(this,ce,0),this._includeOnlyWithLayerMask=(v(this,Ce),v(this,Pe,0)),this._lightmapMode=(v(this,De),v(this,be,0)),this._shadowGenerators=(v(this,ne),null),this._excludedMeshesIds=new Array,this._includedOnlyMeshesIds=new Array,this._currentViewDepth=0,this._clusteredContainer=null,this._isLight=!0,q||this.getScene().addLight(this),this._uniformBuffer=new _l(this.getScene().getEngine(),void 0,void 0,x),this._buildUniformLayout(),this.includedOnlyMeshes=[],this.excludedMeshes=[],q||this._resyncMeshes()}transferTexturesToEffect(x,P){return this}_bindLight(x,P,q,ie,ae=!0){const _e=x.toString();let Be=!1;if(this._uniformBuffer.bindToEffect(q,"Light"+_e),this._renderId!==P.getRenderId()||this._lastUseSpecular!==ie||!this._uniformBuffer.useUbo){this._renderId=P.getRenderId(),this._lastUseSpecular=ie;const Fe=this.getScaledIntensity();this.transferToEffect(q,_e),this.diffuse.scaleToRef(Fe,Mt.Color3[0]),this._uniformBuffer.updateColor4("vLightDiffuse",Mt.Color3[0],this.range,_e),ie&&(this.specular.scaleToRef(Fe,Mt.Color3[1]),this._uniformBuffer.updateColor4("vLightSpecular",Mt.Color3[1],this.radius,_e)),Be=!0}if(this.transferTexturesToEffect(q,_e),P.shadowsEnabled&&this.shadowEnabled&&ae){const Fe=this.getShadowGenerator(P.activeCamera)??this.getShadowGenerator();Fe&&(Fe.bindShadowLight(_e,q),Be=!0)}Be?this._uniformBuffer.update():this._uniformBuffer.bindUniformBuffer()}getClassName(){return"Light"}toString(x){let P="Name: "+this.name;if(P+=", type: "+["Point","Directional","Spot","Hemispheric","Clustered"][this.getTypeID()],this.animations)for(let q=0;q<this.animations.length;q++)P+=", animation[0]: "+this.animations[q].toString(x);return P}_syncParentEnabledState(){super._syncParentEnabledState(),this.isDisposed()||this._resyncMeshes()}setEnabled(x){super.setEnabled(x),this._resyncMeshes()}getShadowGenerator(x=null){return this._shadowGenerators===null?null:this._shadowGenerators.get(x)??null}getShadowGenerators(){return this._shadowGenerators}getAbsolutePosition(){return G.Zero()}canAffectMesh(x){return x?!(this.includedOnlyMeshes&&this.includedOnlyMeshes.length>0&&this.includedOnlyMeshes.indexOf(x)===-1||this.excludedMeshes&&this.excludedMeshes.length>0&&this.excludedMeshes.indexOf(x)!==-1||this.includeOnlyWithLayerMask!==0&&(this.includeOnlyWithLayerMask&x.layerMask)===0||this.excludeWithLayerMask!==0&&this.excludeWithLayerMask&x.layerMask):!0}dispose(x,P=!1){if(this._shadowGenerators){const q=this._shadowGenerators.values();for(let ie=q.next();ie.done!==!0;ie=q.next())ie.value.dispose();this._shadowGenerators=null}if(this.getScene().stopAnimation(this),this._parentContainer){const q=this._parentContainer.lights.indexOf(this);q>-1&&this._parentContainer.lights.splice(q,1),this._parentContainer=null}for(const q of this.getScene().meshes)q._removeLightSource(this,!0);this._uniformBuffer.dispose(),this.getScene().removeLight(this),super.dispose(x,P)}getTypeID(){return 0}getScaledIntensity(){return this._photometricScale*this.intensity}clone(x,P=null){const q=a.GetConstructorFromName(this.getTypeID(),x,this.getScene());if(!q)return null;const ie=Ze.Clone(q,this);return x&&(ie.name=x),P&&(ie.parent=P),ie.setEnabled(this.isEnabled()),this.onClonedObservable.notifyObservers(ie),ie}serialize(){const x=Ze.Serialize(this);if(x.uniqueId=this.uniqueId,x.type=this.getTypeID(),this.parent&&this.parent._serializeAsParent(x),this.excludedMeshes.length>0){x.excludedMeshesIds=[];for(const P of this.excludedMeshes)x.excludedMeshesIds.push(P.id)}if(this.includedOnlyMeshes.length>0){x.includedOnlyMeshesIds=[];for(const P of this.includedOnlyMeshes)x.includedOnlyMeshesIds.push(P.id)}return Ze.AppendSerializedAnimations(this,x),x.ranges=this.serializeAnimationRanges(),x.isEnabled=this.isEnabled(),x}static GetConstructorFromName(x,P,q){const ie=kt.Construct("Light_Type_"+x,P,q);return ie||null}static Parse(x,P,q=""){const ie=a.GetConstructorFromName(x.type,x.name,P);if(!ie)return null;const ae=Ze.Parse(ie,x,P,q);if(x.excludedMeshesIds&&(ae._excludedMeshesIds=x.excludedMeshesIds),x.includedOnlyMeshesIds&&(ae._includedOnlyMeshesIds=x.includedOnlyMeshesIds),x.parentId!==void 0&&(ae._waitingParentId=x.parentId),x.parentInstanceIndex!==void 0&&(ae._waitingParentInstanceIndex=x.parentInstanceIndex),x.falloffType!==void 0&&(ae.falloffType=x.falloffType),x.lightmapMode!==void 0&&(ae.lightmapMode=x.lightmapMode),x.animations){for(let _e=0;_e<x.animations.length;_e++){const Be=x.animations[_e],Fe=Ji("BABYLON.Animation");Fe&&ae.animations.push(Fe.Parse(Be))}kt.ParseAnimationRanges(ae,x,P)}return x.autoAnimate&&P.beginAnimation(ae,x.autoAnimateFrom,x.autoAnimateTo,x.autoAnimateLoop,x.autoAnimateSpeed||1),x.isEnabled!==void 0&&ae.setEnabled(x.isEnabled),ae._onParsed(x,P,q),ae}_onParsed(x,P,q=""){}_hookArrayForExcluded(x){const P=x.push;x.push=(...ie)=>{const ae=P.apply(x,ie);if(this._clusteredContainer)return ae;for(const _e of ie)_e._resyncLightSource(this);return ae};const q=x.splice;x.splice=(ie,ae)=>{const _e=q.call(x,ie,ae??x.length);if(this._clusteredContainer)return _e;for(const Be of _e)Be._resyncLightSource(this);return _e},this._resyncMeshes()}_hookArrayForIncludedOnly(x){const P=x.push;x.push=(...ie)=>{const ae=P.apply(x,ie);return this._resyncMeshes(),ae};const q=x.splice;x.splice=(ie,ae)=>{const _e=q.call(x,ie,ae??x.length);return this._resyncMeshes(),_e},this._resyncMeshes()}_resyncMeshes(){if(!this._clusteredContainer)for(const x of this.getScene().meshes)x._resyncLightSource(this)}_markMeshesAsLightDirty(){for(const x of this.getScene().meshes)x.lightSources.indexOf(this)!==-1&&x._markSubMeshesAsLightDirty()}_computePhotometricScale(){this._photometricScale=this._getPhotometricScale(),this.getScene().resetCachedMaterial()}_getPhotometricScale(){let x=0;const P=this.getTypeID();let q=this.intensityMode;switch(q===a.INTENSITYMODE_AUTOMATIC&&(P===a.LIGHTTYPEID_DIRECTIONALLIGHT?q=a.INTENSITYMODE_ILLUMINANCE:q=a.INTENSITYMODE_LUMINOUSINTENSITY),P){case a.LIGHTTYPEID_POINTLIGHT:case a.LIGHTTYPEID_SPOTLIGHT:switch(q){case a.INTENSITYMODE_LUMINOUSPOWER:x=1/(4*Math.PI);break;case a.INTENSITYMODE_LUMINOUSINTENSITY:x=1;break;case a.INTENSITYMODE_LUMINANCE:x=this.radius*this.radius;break}break;case a.LIGHTTYPEID_DIRECTIONALLIGHT:switch(q){case a.INTENSITYMODE_ILLUMINANCE:x=1;break;case a.INTENSITYMODE_LUMINANCE:{let ie=this.radius;ie=Math.max(ie,.001),x=2*Math.PI*(1-Math.cos(ie));break}}break;case a.LIGHTTYPEID_HEMISPHERICLIGHT:x=1;break;case a.LIGHTTYPEID_RECT_AREALIGHT:x=1;break}return x}_reorderLightsInScene(){const x=this.getScene();this._renderPriority!=0&&(x.requireLightSorting=!0),this.getScene().sortLightsByPriority()}areLightTexturesReady(){return!0}_isReady(){return!0}},e=new WeakMap,(()=>{const U=typeof Symbol=="function"&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;s=[it()],r=[it()],f=[k()],_=[k()],m=[k()],S=[k()],C=[k()],p=[k()],b=[z("_reorderLightsInScene")],H=[k("shadowEnabled")],j=[k("excludeWithLayerMask")],Le=[k("includeOnlyWithLayerMask")],Ne=[k("lightmapMode")],O(a,null,m,{kind:"getter",name:"range",static:!1,private:!1,access:{has:x=>"range"in x,get:x=>x.range},metadata:U},null,i),O(a,null,S,{kind:"getter",name:"intensityMode",static:!1,private:!1,access:{has:x=>"intensityMode"in x,get:x=>x.intensityMode},metadata:U},null,i),O(a,null,C,{kind:"getter",name:"radius",static:!1,private:!1,access:{has:x=>"radius"in x,get:x=>x.radius},metadata:U},null,i),O(a,null,b,{kind:"accessor",name:"renderPriority",static:!1,private:!1,access:{has:x=>"renderPriority"in x,get:x=>x.renderPriority,set:(x,P)=>{x.renderPriority=P}},metadata:U},D,L),O(null,null,s,{kind:"field",name:"diffuse",static:!1,private:!1,access:{has:x=>"diffuse"in x,get:x=>x.diffuse,set:(x,P)=>{x.diffuse=P}},metadata:U},n,l),O(null,null,r,{kind:"field",name:"specular",static:!1,private:!1,access:{has:x=>"specular"in x,get:x=>x.specular,set:(x,P)=>{x.specular=P}},metadata:U},o,c),O(null,null,f,{kind:"field",name:"falloffType",static:!1,private:!1,access:{has:x=>"falloffType"in x,get:x=>x.falloffType,set:(x,P)=>{x.falloffType=P}},metadata:U},u,d),O(null,null,_,{kind:"field",name:"intensity",static:!1,private:!1,access:{has:x=>"intensity"in x,get:x=>x.intensity,set:(x,P)=>{x.intensity=P}},metadata:U},g,E),O(null,null,p,{kind:"field",name:"_renderPriority",static:!1,private:!1,access:{has:x=>"_renderPriority"in x,get:x=>x._renderPriority,set:(x,P)=>{x._renderPriority=P}},metadata:U},M,R),O(null,null,H,{kind:"field",name:"_shadowEnabled",static:!1,private:!1,access:{has:x=>"_shadowEnabled"in x,get:x=>x._shadowEnabled,set:(x,P)=>{x._shadowEnabled=P}},metadata:U},B,F),O(null,null,j,{kind:"field",name:"_excludeWithLayerMask",static:!1,private:!1,access:{has:x=>"_excludeWithLayerMask"in x,get:x=>x._excludeWithLayerMask,set:(x,P)=>{x._excludeWithLayerMask=P}},metadata:U},ce,Ce),O(null,null,Le,{kind:"field",name:"_includeOnlyWithLayerMask",static:!1,private:!1,access:{has:x=>"_includeOnlyWithLayerMask"in x,get:x=>x._includeOnlyWithLayerMask,set:(x,P)=>{x._includeOnlyWithLayerMask=P}},metadata:U},Pe,De),O(null,null,Ne,{kind:"field",name:"_lightmapMode",static:!1,private:!1,access:{has:x=>"_lightmapMode"in x,get:x=>x._lightmapMode,set:(x,P)=>{x._lightmapMode=P}},metadata:U},be,ne),U&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:U})})(),a.FALLOFF_DEFAULT=He.FALLOFF_DEFAULT,a.FALLOFF_PHYSICAL=He.FALLOFF_PHYSICAL,a.FALLOFF_GLTF=He.FALLOFF_GLTF,a.FALLOFF_STANDARD=He.FALLOFF_STANDARD,a.LIGHTMAP_DEFAULT=He.LIGHTMAP_DEFAULT,a.LIGHTMAP_SPECULAR=He.LIGHTMAP_SPECULAR,a.LIGHTMAP_SHADOWSONLY=He.LIGHTMAP_SHADOWSONLY,a.INTENSITYMODE_AUTOMATIC=He.INTENSITYMODE_AUTOMATIC,a.INTENSITYMODE_LUMINOUSPOWER=He.INTENSITYMODE_LUMINOUSPOWER,a.INTENSITYMODE_LUMINOUSINTENSITY=He.INTENSITYMODE_LUMINOUSINTENSITY,a.INTENSITYMODE_ILLUMINANCE=He.INTENSITYMODE_ILLUMINANCE,a.INTENSITYMODE_LUMINANCE=He.INTENSITYMODE_LUMINANCE,a.LIGHTTYPEID_POINTLIGHT=He.LIGHTTYPEID_POINTLIGHT,a.LIGHTTYPEID_DIRECTIONALLIGHT=He.LIGHTTYPEID_DIRECTIONALLIGHT,a.LIGHTTYPEID_SPOTLIGHT=He.LIGHTTYPEID_SPOTLIGHT,a.LIGHTTYPEID_HEMISPHERICLIGHT=He.LIGHTTYPEID_HEMISPHERICLIGHT,a.LIGHTTYPEID_RECT_AREALIGHT=He.LIGHTTYPEID_RECT_AREALIGHT,a})();class oc{constructor(){this.rootNodes=[],this.cameras=[],this.lights=[],this.meshes=[],this.skeletons=[],this.particleSystems=[],this.animations=[],this.animationGroups=[],this.multiMaterials=[],this.materials=[],this.morphTargetManagers=[],this.geometries=[],this.transformNodes=[],this.actionManagers=[],this.textures=[],this._environmentTexture=null,this.postProcesses=[],this.sounds=null,this.effectLayers=[],this.layers=[],this.reflectionProbes=[],this.spriteManagers=[]}get environmentTexture(){return this._environmentTexture}set environmentTexture(e){this._environmentTexture=e}getNodes(){let e=[];e=e.concat(this.meshes),e=e.concat(this.lights),e=e.concat(this.cameras),e=e.concat(this.transformNodes);for(const t of this.skeletons)e=e.concat(t.bones);return e}}class fd extends oc{}class ud{constructor(){this.rootNodes=[],this.skeletons=[],this.animationGroups=[]}dispose(){const e=this.rootNodes;for(const s of e)s.dispose();e.length=0;const t=this.skeletons;for(const s of t)s.dispose();t.length=0;const i=this.animationGroups;for(const s of i)s.dispose();i.length=0}}class hd extends oc{constructor(e){super(),this._wasAddedToScene=!1,e=e||bt.LastCreatedScene,e&&(this.scene=e,this.proceduralTextures=[],this._onSceneDisposedObserver=e.onDisposeObservable.add(()=>{this._wasAddedToScene||this.dispose()}),this._onContextRestoredObserver=e.getEngine().onContextRestoredObservable.add(()=>{for(const t of this.geometries)t._rebuild();for(const t of this.meshes)t._rebuild();for(const t of this.particleSystems)t.rebuild();for(const t of this.textures)t._rebuild();for(const t of this.spriteManagers)t.rebuild()}))}_topologicalSort(e){const t=new Map;for(const r of e)t.set(r.uniqueId,r);const i={dependsOn:new Map,dependedBy:new Map};for(const r of e){const o=r.uniqueId;i.dependsOn.set(o,new Set),i.dependedBy.set(o,new Set)}for(const r of e){const o=r.uniqueId,c=i.dependsOn.get(o);if(r instanceof es){const u=r.sourceMesh;t.has(u.uniqueId)&&(c.add(u.uniqueId),i.dependedBy.get(u.uniqueId).add(o))}const f=i.dependedBy.get(o);for(const u of r.getDescendants()){const d=u.uniqueId;t.has(d)&&(f.add(d),i.dependsOn.get(d).add(o))}}const s=[],n=[];for(const r of e){const o=r.uniqueId;i.dependsOn.get(o).size===0&&(n.push(r),t.delete(o))}const l=n;for(;l.length>0;){const r=l.shift();s.push(r);const o=i.dependedBy.get(r.uniqueId);for(const c of Array.from(o.values())){const f=i.dependsOn.get(c);f.delete(r.uniqueId),f.size===0&&t.get(c)&&(l.push(t.get(c)),t.delete(c))}}return t.size>0&&(se.Error("SceneSerializer._topologicalSort: There were unvisited nodes:"),t.forEach(r=>{se.Error(r.name)})),s}_addNodeAndDescendantsToList(e,t,i,s){if(!(!i||s&&!s(i)||t.has(i.uniqueId))){e.push(i),t.add(i.uniqueId);for(const n of i.getDescendants(!0))this._addNodeAndDescendantsToList(e,t,n,s)}}_isNodeInContainer(e){return e instanceof le&&this.meshes.indexOf(e)!==-1||e instanceof Je&&this.transformNodes.indexOf(e)!==-1||e instanceof ts&&this.lights.indexOf(e)!==-1||e instanceof Zi&&this.cameras.indexOf(e)!==-1}_isValidHierarchy(){for(const e of this.meshes)if(e.parent&&!this._isNodeInContainer(e.parent))return se.Warn(`Node ${e.name} has a parent that is not in the container.`),!1;for(const e of this.transformNodes)if(e.parent&&!this._isNodeInContainer(e.parent))return se.Warn(`Node ${e.name} has a parent that is not in the container.`),!1;for(const e of this.lights)if(e.parent&&!this._isNodeInContainer(e.parent))return se.Warn(`Node ${e.name} has a parent that is not in the container.`),!1;for(const e of this.cameras)if(e.parent&&!this._isNodeInContainer(e.parent))return se.Warn(`Node ${e.name} has a parent that is not in the container.`),!1;return!0}instantiateModelsToScene(e,t=!1,i){this._isValidHierarchy()||je.Warn("SceneSerializer.InstantiateModelsToScene: The Asset Container hierarchy is not valid.");const s={},n={},l=new ud,r=[],o=[],c={doNotInstantiate:!0,...i},f=(E,m)=>{if(s[E.uniqueId]=m.uniqueId,n[m.uniqueId]=m,e&&(m.name=e(E.name)),m instanceof K){const S=m;if(S.morphTargetManager){const C=E.morphTargetManager;S.morphTargetManager=C.clone();for(let p=0;p<C.numTargets;p++){const M=C.getTarget(p),R=S.morphTargetManager.getTarget(p);s[M.uniqueId]=R.uniqueId,n[R.uniqueId]=R}}}},u=[],d=new Set;for(const E of this.transformNodes)E.parent===null&&this._addNodeAndDescendantsToList(u,d,E,c.predicate);for(const E of this.meshes)E.parent===null&&this._addNodeAndDescendantsToList(u,d,E,c.predicate);const _=this._topologicalSort(u),g=(E,m)=>{if(f(E,m),E.parent){const S=s[E.parent.uniqueId],C=n[S];C?m.parent=C:m.parent=E.parent}if(m.position&&E.position&&m.position.copyFrom(E.position),m.rotationQuaternion&&E.rotationQuaternion&&m.rotationQuaternion.copyFrom(E.rotationQuaternion),m.rotation&&E.rotation&&m.rotation.copyFrom(E.rotation),m.scaling&&E.scaling&&m.scaling.copyFrom(E.scaling),m.material){const S=m;if(S.material)if(t){const C=E.material;if(o.indexOf(C)===-1){let p=C.clone(e?e(C.name):"Clone of "+C.name);if(o.push(C),s[C.uniqueId]=p.uniqueId,n[p.uniqueId]=p,C.getClassName()==="MultiMaterial"){const M=C;for(const R of M.subMaterials)R&&(p=R.clone(e?e(R.name):"Clone of "+R.name),o.push(R),s[R.uniqueId]=p.uniqueId,n[p.uniqueId]=p);M.subMaterials=M.subMaterials.map(R=>R&&n[s[R.uniqueId]])}}S.getClassName()!=="InstancedMesh"&&(S.material=n[s[C.uniqueId]])}else S.material.getClassName()==="MultiMaterial"?this.scene.multiMaterials.indexOf(S.material)===-1&&this.scene.addMultiMaterial(S.material):this.scene.materials.indexOf(S.material)===-1&&this.scene.addMaterial(S.material)}m.parent===null&&l.rootNodes.push(m)};for(const E of _)if(E.getClassName()==="InstancedMesh"){const m=E,S=m.sourceMesh,C=s[S.uniqueId],M=(typeof C=="number"?n[C]:S).createInstance(m.name);g(m,M)}else{let m=!0;E.getClassName()==="TransformNode"||E.getClassName()==="Node"||E.skeleton||!E.getTotalVertices||E.getTotalVertices()===0?m=!1:c.doNotInstantiate&&(typeof c.doNotInstantiate=="function"?m=!c.doNotInstantiate(E):m=!c.doNotInstantiate);const S=m?E.createInstance(`instance of ${E.name}`):E.clone(`Clone of ${E.name}`,null,!0);if(!S)throw new Error(`Could not clone or instantiate node on Asset Container ${E.name}`);g(E,S)}for(const E of this.skeletons){if(c.predicate&&!c.predicate(E))continue;const m=E.clone(e?e(E.name):"Clone of "+E.name);for(const S of this.meshes)if(S.skeleton===E&&!S.isAnInstance){const C=n[s[S.uniqueId]];if(!C||C.isAnInstance||(C.skeleton=m,r.indexOf(m)!==-1))continue;r.push(m);for(const p of m.bones)p._linkedTransformNode&&(p._linkedTransformNode=n[s[p._linkedTransformNode.uniqueId]])}l.skeletons.push(m)}for(const E of this.animationGroups){if(c.predicate&&!c.predicate(E))continue;const m=E.clone(e?e(E.name):"Clone of "+E.name,S=>n[s[S.uniqueId]]||S);l.animationGroups.push(m)}return l}addAllToScene(){if(!this._wasAddedToScene){this._isValidHierarchy()||je.Warn("SceneSerializer.addAllToScene: The Asset Container hierarchy is not valid."),this._wasAddedToScene=!0,this.addToScene(null),this.environmentTexture&&(this.scene.environmentTexture=this.environmentTexture);for(const e of this.scene._serializableComponents)e.addFromContainer(this);this.scene.getEngine().onContextRestoredObservable.remove(this._onContextRestoredObserver),this._onContextRestoredObserver=null}}addToScene(e=null){const t=[];for(const i of this.cameras)e&&!e(i)||(this.scene.addCamera(i),t.push(i));for(const i of this.lights)e&&!e(i)||(this.scene.addLight(i),t.push(i));for(const i of this.meshes)e&&!e(i)||(this.scene.addMesh(i),t.push(i));for(const i of this.skeletons)e&&!e(i)||this.scene.addSkeleton(i);for(const i of this.animations)e&&!e(i)||this.scene.addAnimation(i);for(const i of this.animationGroups)e&&!e(i)||this.scene.addAnimationGroup(i);for(const i of this.multiMaterials)e&&!e(i)||this.scene.addMultiMaterial(i);for(const i of this.materials)e&&!e(i)||this.scene.addMaterial(i);for(const i of this.morphTargetManagers)e&&!e(i)||this.scene.addMorphTargetManager(i);for(const i of this.geometries)e&&!e(i)||this.scene.addGeometry(i);for(const i of this.transformNodes)e&&!e(i)||(this.scene.addTransformNode(i),t.push(i));for(const i of this.actionManagers)e&&!e(i)||this.scene.addActionManager(i);for(const i of this.textures)e&&!e(i)||this.scene.addTexture(i);for(const i of this.reflectionProbes)e&&!e(i)||this.scene.addReflectionProbe(i);for(const i of this.spriteManagers)e&&!e(i)||(this.scene.spriteManagers||(this.scene.spriteManagers=[]),this.scene.spriteManagers.push(i));if(t.length){const i=new Set(this.scene.meshes);for(const s of this.scene.lights)i.add(s);for(const s of this.scene.cameras)i.add(s);for(const s of this.scene.transformNodes)i.add(s);for(const s of this.skeletons)for(const n of s.bones)i.add(n);for(const s of t)s.parent&&!i.has(s.parent)&&(s.setParent?s.setParent(null):s.parent=null)}}removeAllFromScene(){this._isValidHierarchy()||je.Warn("SceneSerializer.removeAllFromScene: The Asset Container hierarchy is not valid."),this._wasAddedToScene=!1,this.removeFromScene(null),this.environmentTexture===this.scene.environmentTexture&&(this.scene.environmentTexture=null);for(const e of this.scene._serializableComponents)e.removeFromContainer(this)}removeFromScene(e=null){for(const t of this.cameras)e&&!e(t)||this.scene.removeCamera(t);for(const t of this.lights)e&&!e(t)||this.scene.removeLight(t);for(const t of this.meshes)e&&!e(t)||this.scene.removeMesh(t,!0);for(const t of this.skeletons)e&&!e(t)||this.scene.removeSkeleton(t);for(const t of this.animations)e&&!e(t)||this.scene.removeAnimation(t);for(const t of this.animationGroups)e&&!e(t)||this.scene.removeAnimationGroup(t);for(const t of this.multiMaterials)e&&!e(t)||this.scene.removeMultiMaterial(t);for(const t of this.materials)e&&!e(t)||this.scene.removeMaterial(t);for(const t of this.morphTargetManagers)e&&!e(t)||this.scene.removeMorphTargetManager(t);for(const t of this.geometries)e&&!e(t)||this.scene.removeGeometry(t);for(const t of this.transformNodes)e&&!e(t)||this.scene.removeTransformNode(t);for(const t of this.actionManagers)e&&!e(t)||this.scene.removeActionManager(t);for(const t of this.textures)e&&!e(t)||this.scene.removeTexture(t);for(const t of this.reflectionProbes)e&&!e(t)||this.scene.removeReflectionProbe(t);for(const t of this.spriteManagers)if(!(e&&!e(t))&&this.scene.spriteManagers){const i=this.scene.spriteManagers.indexOf(t);i!==-1&&this.scene.spriteManagers.splice(i,1)}}dispose(){const e=this.cameras.slice(0);for(const E of e)E.dispose();this.cameras.length=0;const t=this.lights.slice(0);for(const E of t)E.dispose();this.lights.length=0;const i=this.meshes.slice(0);for(const E of i)E.dispose();this.meshes.length=0;const s=this.skeletons.slice(0);for(const E of s)E.dispose();this.skeletons.length=0;const n=this.animationGroups.slice(0);for(const E of n)E.dispose();this.animationGroups.length=0;const l=this.multiMaterials.slice(0);for(const E of l)E.dispose();this.multiMaterials.length=0;const r=this.materials.slice(0);for(const E of r)E.dispose();this.materials.length=0;const o=this.geometries.slice(0);for(const E of o)E.dispose();this.geometries.length=0;const c=this.transformNodes.slice(0);for(const E of c)E.dispose();this.transformNodes.length=0;const f=this.actionManagers.slice(0);for(const E of f)E.dispose();this.actionManagers.length=0;const u=this.textures.slice(0);for(const E of u)E.dispose();this.textures.length=0;const d=this.reflectionProbes.slice(0);for(const E of d)E.dispose();this.reflectionProbes.length=0;const _=this.morphTargetManagers.slice(0);for(const E of _)E.dispose();this.morphTargetManagers.length=0;const g=this.spriteManagers.slice(0);for(const E of g)E.dispose();this.spriteManagers.length=0,this.environmentTexture&&(this.environmentTexture.dispose(),this.environmentTexture=null);for(const E of this.scene._serializableComponents)E.removeFromContainer(this,!0);this._onContextRestoredObserver&&(this.scene.getEngine().onContextRestoredObservable.remove(this._onContextRestoredObserver),this._onContextRestoredObserver=null),this._onSceneDisposedObserver&&(this.scene.onDisposeObservable.remove(this._onSceneDisposedObserver),this._onSceneDisposedObserver=null)}_moveAssets(e,t,i){if(!(!e||!t))for(const s of e){let n=!0;if(i){for(const l of i)if(s===l){n=!1;break}}n&&(t.push(s),s._parentContainer=this)}}moveAllFromScene(e){this._wasAddedToScene=!1,e===void 0&&(e=new fd);for(const t in this)Object.prototype.hasOwnProperty.call(this,t)&&(this[t]=this[t]||(t==="_environmentTexture"?null:[]),this._moveAssets(this.scene[t],this[t],e[t]));this.environmentTexture=this.scene.environmentTexture,this.removeAllFromScene()}createRootMesh(){const e=new K("assetContainerRootMesh",this.scene);for(const t of this.meshes)t.parent||e.addChild(t);return this.meshes.unshift(e),e}mergeAnimationsTo(e=bt.LastCreatedScene,t,i=null){if(!e)return se.Error("No scene available to merge animations to"),[];const s=i||(o=>{let c;const f=o.animations.length?o.animations[0].targetProperty:"",u=o.name.split(".").join("").split("_primitive")[0];switch(f){case"position":case"rotationQuaternion":c=e.getTransformNodeByName(o.name)||e.getTransformNodeByName(u);break;case"influence":c=e.getMorphTargetByName(o.name)||e.getMorphTargetByName(u);break;default:c=e.getNodeByName(o.name)||e.getNodeByName(u)}return c}),n=this.getNodes();for(const o of n){const c=s(o);if(c!==null){for(const f of o.animations){const u=c.animations.filter(d=>d.targetProperty===f.targetProperty);for(const d of u){const _=c.animations.indexOf(d,0);_>-1&&c.animations.splice(_,1)}}c.animations=c.animations.concat(o.animations)}}const l=[],r=this.animationGroups.slice();for(const o of r){l.push(o.clone(o.name,s));for(const c of o.animatables)c.stop()}for(const o of t){const c=s(o.target);c&&(e.beginAnimation(c,o.fromFrame,o.toFrame,o.loopAnimation,o.speedRatio,o.onAnimationEnd?o.onAnimationEnd:void 0,void 0,!0,void 0,o.onAnimationLoop?o.onAnimationLoop:void 0),e.stopAnimation(o.target))}return l}populateRootNodes(){this.rootNodes.length=0;for(const e of this.meshes)!e.parent&&this.rootNodes.indexOf(e)===-1&&this.rootNodes.push(e);for(const e of this.transformNodes)!e.parent&&this.rootNodes.indexOf(e)===-1&&this.rootNodes.push(e);for(const e of this.lights)!e.parent&&this.rootNodes.indexOf(e)===-1&&this.rootNodes.push(e);for(const e of this.cameras)!e.parent&&this.rootNodes.indexOf(e)===-1&&this.rootNodes.push(e)}addAllAssetsToContainer(e){if(!e)return;const t=[],i=new Set;for(t.push(e);t.length>0;){const s=t.pop();if(s instanceof K?(s.geometry&&this.geometries.indexOf(s.geometry)===-1&&this.geometries.push(s.geometry),this.meshes.push(s)):s instanceof es?this.meshes.push(s):s instanceof Je?this.transformNodes.push(s):s instanceof ts?this.lights.push(s):s instanceof Zi&&this.cameras.push(s),s instanceof le){if(s.material&&this.materials.indexOf(s.material)===-1){this.materials.push(s.material);for(const n of s.material.getActiveTextures())this.textures.indexOf(n)===-1&&this.textures.push(n)}s.skeleton&&this.skeletons.indexOf(s.skeleton)===-1&&this.skeletons.push(s.skeleton),s.morphTargetManager&&this.morphTargetManagers.indexOf(s.morphTargetManager)===-1&&this.morphTargetManagers.push(s.morphTargetManager)}for(const n of s.getChildren())i.has(n)||t.push(n);i.add(s)}this.populateRootNodes()}_getByTags(e,t,i){if(t===void 0)return e;const s=[];for(const n in e){const l=e[n];Re&&Re.MatchesQuery(l,t)&&(!i||i(l))&&s.push(l)}return s}getMeshesByTags(e,t){return this._getByTags(this.meshes,e,t)}getCamerasByTags(e,t){return this._getByTags(this.cameras,e,t)}getLightsByTags(e,t){return this._getByTags(this.lights,e,t)}getMaterialsByTags(e,t){return this._getByTags(this.materials,e,t).concat(this._getByTags(this.multiMaterials,e,t))}getTransformNodesByTags(e,t){return this._getByTags(this.transformNodes,e,t)}}class is{constructor(e){this.byteOffset=0,this.buffer=e}async loadAsync(e){const t=await this.buffer.readAsync(this.byteOffset,e);this._dataView=new DataView(t.buffer,t.byteOffset,t.byteLength),this._dataByteOffset=0}readUint32(){const e=this._dataView.getUint32(this._dataByteOffset,!0);return this._dataByteOffset+=4,this.byteOffset+=4,e}readUint8Array(e){const t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._dataByteOffset,e);return this._dataByteOffset+=e,this.byteOffset+=e,t}readString(e){return Qu(this.readUint8Array(e))}skipBytes(e){this._dataByteOffset+=e,this.byteOffset+=e}}function Ts(a,e,t,i){const s={externalResourceFunction:i};return t&&(s.uri=e==="file:"?t:e+t),ArrayBuffer.isView(a)?GLTFValidator.validateBytes(a,s):GLTFValidator.validateString(a,s)}function dd(){const a=[];onmessage=e=>{const t=e.data;switch(t.id){case"init":{importScripts(t.url);break}case"validate":{Ts(t.data,t.rootUrl,t.fileName,i=>new Promise((s,n)=>{const l=a.length;a.push({resolve:s,reject:n}),postMessage({id:"getExternalResource",index:l,uri:i})})).then(i=>{postMessage({id:"validate.resolve",value:i})},i=>{postMessage({id:"validate.reject",reason:i})});break}case"getExternalResource.resolve":{a[t.index].resolve(t.value);break}case"getExternalResource.reject":{a[t.index].reject(t.reason);break}}}}class zi{static ValidateAsync(e,t,i,s){return typeof Worker=="function"?new Promise((n,l)=>{const r=`${Ts}(${dd})()`,o=URL.createObjectURL(new Blob([r],{type:"application/javascript"})),c=new Worker(o),f=d=>{c.removeEventListener("error",f),c.removeEventListener("message",u),l(d)},u=d=>{const _=d.data;switch(_.id){case"getExternalResource":{s(_.uri).then(g=>{c.postMessage({id:"getExternalResource.resolve",index:_.index,value:g},[g.buffer])},g=>{c.postMessage({id:"getExternalResource.reject",index:_.index,reason:g})});break}case"validate.resolve":{c.removeEventListener("error",f),c.removeEventListener("message",u),zi._LastResults=_.value,n(_.value),c.terminate();break}case"validate.reject":c.removeEventListener("error",f),c.removeEventListener("message",u),l(_.reason),c.terminate()}};if(c.addEventListener("error",f),c.addEventListener("message",u),c.postMessage({id:"init",url:je.GetBabylonScriptURL(this.Configuration.url)}),ArrayBuffer.isView(e)){const d=e.slice();c.postMessage({id:"validate",data:d,rootUrl:t,fileName:i},[d.buffer])}else c.postMessage({id:"validate",data:e,rootUrl:t,fileName:i})}):(this._LoadScriptPromise||(this._LoadScriptPromise=je.LoadBabylonScriptAsync(this.Configuration.url)),this._LoadScriptPromise.then(()=>Ts(e,t,i,s)))}}zi.Configuration={url:`${je._DefaultCdnUrl}/gltf_validator.js`},zi._LastResults=null;const Dt="Z2xURg",ss={name:"gltf",extensions:{".gltf":{isBinary:!1,mimeType:"model/gltf+json"},".glb":{isBinary:!0,mimeType:"model/gltf-binary"}},canDirectLoad(a){return a.indexOf("asset")!==-1&&a.indexOf("version")!==-1||a.startsWith("data:base64,"+Dt)||a.startsWith("data:;base64,"+Dt)||a.startsWith("data:application/octet-stream;base64,"+Dt)||a.startsWith("data:model/gltf-binary;base64,"+Dt)}};function lc(a,e,t){try{return Promise.resolve(new Uint8Array(a,e,t))}catch(i){return Promise.reject(i)}}function _d(a,e,t){try{if(e<0||e>=a.byteLength)throw new RangeError("Offset is out of range.");if(e+t>a.byteLength)throw new RangeError("Length is out of range.");return Promise.resolve(new Uint8Array(a.buffer,a.byteOffset+e,t))}catch(i){return Promise.reject(i)}}var Vi;(function(a){a[a.AUTO=0]="AUTO",a[a.FORCE_RIGHT_HANDED=1]="FORCE_RIGHT_HANDED"})(Vi||(Vi={}));var Xt;(function(a){a[a.NONE=0]="NONE",a[a.FIRST=1]="FIRST",a[a.ALL=2]="ALL"})(Xt||(Xt={}));var $e;(function(a){a[a.LOADING=0]="LOADING",a[a.READY=1]="READY",a[a.COMPLETE=2]="COMPLETE"})($e||($e={}));const As=a=>Promise.resolve(a);class cc{constructor(){this.alwaysComputeBoundingBox=!1,this.alwaysComputeSkeletonRootNode=!1,this.animationStartMode=Xt.FIRST,this.compileMaterials=!1,this.compileShadowGenerators=!1,this.coordinateSystemMode=Vi.AUTO,this.createInstances=!0,this.loadAllMaterials=!1,this.loadMorphTargets=!0,this.useMaxMorphTargetInfluencers=!0,this.loadNodeAnimations=!0,this.loadOnlyMaterials=!1,this.loadSkins=!0,this.skipMaterials=!1,this.targetFps=60,this.transparencyAsCoverage=!1,this.useClipPlane=!1,this.useGltfTextureNames=!1,this.useRangeRequests=!1,this.useSRGBBuffers=!0,this.validate=!1,this.useOpenPBR=!1,this.dontUseTransmissionHelper=!1}}const md=new cc;class gd extends cc{constructor(){super(...arguments),this.extensionOptions={},this.preprocessUrlAsync=As}copyFrom(e){e&&(this.alwaysComputeBoundingBox=e.alwaysComputeBoundingBox??this.alwaysComputeBoundingBox,this.alwaysComputeSkeletonRootNode=e.alwaysComputeSkeletonRootNode??this.alwaysComputeSkeletonRootNode,this.animationStartMode=e.animationStartMode??this.animationStartMode,this.capturePerformanceCounters=e.capturePerformanceCounters??this.capturePerformanceCounters,this.compileMaterials=e.compileMaterials??this.compileMaterials,this.compileShadowGenerators=e.compileShadowGenerators??this.compileShadowGenerators,this.coordinateSystemMode=e.coordinateSystemMode??this.coordinateSystemMode,this.createInstances=e.createInstances??this.createInstances,this.customRootNode=e.customRootNode,this.extensionOptions=e.extensionOptions??this.extensionOptions,this.loadAllMaterials=e.loadAllMaterials??this.loadAllMaterials,this.loadMorphTargets=e.loadMorphTargets??this.loadMorphTargets,this.loadNodeAnimations=e.loadNodeAnimations??this.loadNodeAnimations,this.loadOnlyMaterials=e.loadOnlyMaterials??this.loadOnlyMaterials,this.loadSkins=e.loadSkins??this.loadSkins,this.loggingEnabled=e.loggingEnabled??this.loggingEnabled,this.onCameraLoaded=e.onCameraLoaded,this.onMaterialLoaded=e.onMaterialLoaded,this.onMeshLoaded=e.onMeshLoaded,this.onParsed=e.onParsed,this.onSkinLoaded=e.onSkinLoaded,this.onTextureLoaded=e.onTextureLoaded,this.onValidated=e.onValidated,this.preprocessUrlAsync=e.preprocessUrlAsync??this.preprocessUrlAsync,this.skipMaterials=e.skipMaterials??this.skipMaterials,this.targetFps=e.targetFps??this.targetFps,this.transparencyAsCoverage=e.transparencyAsCoverage??this.transparencyAsCoverage,this.useClipPlane=e.useClipPlane??this.useClipPlane,this.useGltfTextureNames=e.useGltfTextureNames??this.useGltfTextureNames,this.useMaxMorphTargetInfluencers=e.useMaxMorphTargetInfluencers??this.useMaxMorphTargetInfluencers,this.useOpenPBR=e.useOpenPBR??this.useOpenPBR,this.useRangeRequests=e.useRangeRequests??this.useRangeRequests,this.useSRGBBuffers=e.useSRGBBuffers??this.useSRGBBuffers,this.validate=e.validate??this.validate,this.dontUseTransmissionHelper=e.dontUseTransmissionHelper??this.dontUseTransmissionHelper)}}class nt extends gd{constructor(e){super(),this.onParsedObservable=new ue,this.onMeshLoadedObservable=new ue,this.onSkinLoadedObservable=new ue,this.onTextureLoadedObservable=new ue,this.onMaterialLoadedObservable=new ue,this.onCameraLoadedObservable=new ue,this.onCompleteObservable=new ue,this.onErrorObservable=new ue,this.onDisposeObservable=new ue,this.onExtensionLoadedObservable=new ue,this.onValidatedObservable=new ue,this._loader=null,this._state=null,this._requests=new Array,this.name=ss.name,this.extensions=ss.extensions,this.onLoaderStateChangedObservable=new ue,this._logIndentLevel=0,this._loggingEnabled=!1,this._log=this._logDisabled,this._capturePerformanceCounters=!1,this._startPerformanceCounter=this._startPerformanceCounterDisabled,this._endPerformanceCounter=this._endPerformanceCounterDisabled,this.copyFrom(Object.assign({...md},e))}get _isPreprocessUrlAsyncSet(){return this.preprocessUrlAsync!==As}set onParsed(e){this._onParsedObserver&&this.onParsedObservable.remove(this._onParsedObserver),e&&(this._onParsedObserver=this.onParsedObservable.add(e))}set onMeshLoaded(e){this._onMeshLoadedObserver&&this.onMeshLoadedObservable.remove(this._onMeshLoadedObserver),e&&(this._onMeshLoadedObserver=this.onMeshLoadedObservable.add(e))}set onSkinLoaded(e){this._onSkinLoadedObserver&&this.onSkinLoadedObservable.remove(this._onSkinLoadedObserver),e&&(this._onSkinLoadedObserver=this.onSkinLoadedObservable.add(t=>e(t.node,t.skinnedNode)))}set onTextureLoaded(e){this._onTextureLoadedObserver&&this.onTextureLoadedObservable.remove(this._onTextureLoadedObserver),e&&(this._onTextureLoadedObserver=this.onTextureLoadedObservable.add(e))}set onMaterialLoaded(e){this._onMaterialLoadedObserver&&this.onMaterialLoadedObservable.remove(this._onMaterialLoadedObserver),e&&(this._onMaterialLoadedObserver=this.onMaterialLoadedObservable.add(e))}set onCameraLoaded(e){this._onCameraLoadedObserver&&this.onCameraLoadedObservable.remove(this._onCameraLoadedObserver),e&&(this._onCameraLoadedObserver=this.onCameraLoadedObservable.add(e))}set onComplete(e){this._onCompleteObserver&&this.onCompleteObservable.remove(this._onCompleteObserver),this._onCompleteObserver=this.onCompleteObservable.add(e)}set onError(e){this._onErrorObserver&&this.onErrorObservable.remove(this._onErrorObserver),this._onErrorObserver=this.onErrorObservable.add(e)}set onDispose(e){this._onDisposeObserver&&this.onDisposeObservable.remove(this._onDisposeObserver),this._onDisposeObserver=this.onDisposeObservable.add(e)}set onExtensionLoaded(e){this._onExtensionLoadedObserver&&this.onExtensionLoadedObservable.remove(this._onExtensionLoadedObserver),this._onExtensionLoadedObserver=this.onExtensionLoadedObservable.add(e)}get loggingEnabled(){return this._loggingEnabled}set loggingEnabled(e){this._loggingEnabled!==e&&(this._loggingEnabled=e,this._loggingEnabled?this._log=this._logEnabled:this._log=this._logDisabled)}get capturePerformanceCounters(){return this._capturePerformanceCounters}set capturePerformanceCounters(e){this._capturePerformanceCounters!==e&&(this._capturePerformanceCounters=e,this._capturePerformanceCounters?(this._startPerformanceCounter=this._startPerformanceCounterEnabled,this._endPerformanceCounter=this._endPerformanceCounterEnabled):(this._startPerformanceCounter=this._startPerformanceCounterDisabled,this._endPerformanceCounter=this._endPerformanceCounterDisabled))}set onValidated(e){this._onValidatedObserver&&this.onValidatedObservable.remove(this._onValidatedObserver),this._onValidatedObserver=this.onValidatedObservable.add(e)}dispose(){this._loader&&(this._loader.dispose(),this._loader=null);for(const e of this._requests)e.abort();this._requests.length=0,delete this._progressCallback,this.preprocessUrlAsync=As,this.onMeshLoadedObservable.clear(),this.onSkinLoadedObservable.clear(),this.onTextureLoadedObservable.clear(),this.onMaterialLoadedObservable.clear(),this.onCameraLoadedObservable.clear(),this.onCompleteObservable.clear(),this.onExtensionLoadedObservable.clear(),this.onDisposeObservable.notifyObservers(void 0),this.onDisposeObservable.clear()}loadFile(e,t,i,s,n,l,r,o){if(ArrayBuffer.isView(t))return this._loadBinary(e,t,i,s,r,o),null;this._progressCallback=n;const c=t.name||je.GetFilename(t);if(l){if(this.useRangeRequests){this.validate&&se.Warn("glTF validation is not supported when range requests are enabled");const f={abort:()=>{},onCompleteObservable:new ue},u={readAsync:(d,_)=>new Promise((g,E)=>{this._loadFile(e,t,m=>{g(new Uint8Array(m))},!0,m=>{E(m)},m=>{m.setRequestHeader("Range",`bytes=${d}-${d+_-1}`)})}),byteLength:0};return this._unpackBinaryAsync(new is(u)).then(d=>{f.onCompleteObservable.notifyObservers(f),s(d)},r?d=>r(void 0,d):void 0),f}return this._loadFile(e,t,f=>{this._validate(e,new Uint8Array(f,0,f.byteLength),i,c),this._unpackBinaryAsync(new is({readAsync:(u,d)=>lc(f,u,d),byteLength:f.byteLength})).then(u=>{s(u)},r?u=>r(void 0,u):void 0)},!0,r)}else return this._loadFile(e,t,f=>{try{this._validate(e,f,i,c),s({json:this._parseJson(f)})}catch{r&&r()}},!1,r)}_loadBinary(e,t,i,s,n,l){this._validate(e,new Uint8Array(t.buffer,t.byteOffset,t.byteLength),i,l),this._unpackBinaryAsync(new is({readAsync:(r,o)=>_d(t,r,o),byteLength:t.byteLength})).then(r=>{s(r)},n?r=>n(void 0,r):void 0)}importMeshAsync(e,t,i,s,n,l){return Promise.resolve().then(()=>(this.onParsedObservable.notifyObservers(i),this.onParsedObservable.clear(),this._log(`Loading ${l||""}`),this._loader=this._getLoader(i),this._loader.importMeshAsync(e,t,null,i,s,n,l)))}loadAsync(e,t,i,s,n){return Promise.resolve().then(()=>(this.onParsedObservable.notifyObservers(t),this.onParsedObservable.clear(),this._log(`Loading ${n||""}`),this._loader=this._getLoader(t),this._loader.loadAsync(e,t,i,s,n)))}loadAssetContainerAsync(e,t,i,s,n){return Promise.resolve().then(()=>{this.onParsedObservable.notifyObservers(t),this.onParsedObservable.clear(),this._log(`Loading ${n||""}`),this._loader=this._getLoader(t);const l=new hd(e),r=[];this.onMaterialLoadedObservable.add(u=>{r.push(u)});const o=[];this.onTextureLoadedObservable.add(u=>{o.push(u)});const c=[];this.onCameraLoadedObservable.add(u=>{c.push(u)});const f=[];return this.onMeshLoadedObservable.add(u=>{u.morphTargetManager&&f.push(u.morphTargetManager)}),this._loader.importMeshAsync(null,e,l,t,i,s,n).then(u=>(Array.prototype.push.apply(l.geometries,u.geometries),Array.prototype.push.apply(l.meshes,u.meshes),Array.prototype.push.apply(l.particleSystems,u.particleSystems),Array.prototype.push.apply(l.skeletons,u.skeletons),Array.prototype.push.apply(l.animationGroups,u.animationGroups),Array.prototype.push.apply(l.materials,r),Array.prototype.push.apply(l.textures,o),Array.prototype.push.apply(l.lights,u.lights),Array.prototype.push.apply(l.transformNodes,u.transformNodes),Array.prototype.push.apply(l.cameras,c),Array.prototype.push.apply(l.morphTargetManagers,f),l))})}canDirectLoad(e){return ss.canDirectLoad(e)}directLoad(e,t){if(t.startsWith("base64,"+Dt)||t.startsWith(";base64,"+Dt)||t.startsWith("application/octet-stream;base64,"+Dt)||t.startsWith("model/gltf-binary;base64,"+Dt)){const i=El(t);return this._validate(e,new Uint8Array(i,0,i.byteLength)),this._unpackBinaryAsync(new is({readAsync:(s,n)=>lc(i,s,n),byteLength:i.byteLength}))}return this._validate(e,t),Promise.resolve({json:this._parseJson(t)})}createPlugin(e){return new nt(e[ss.name])}get loaderState(){return this._state}whenCompleteAsync(){return new Promise((e,t)=>{this.onCompleteObservable.addOnce(()=>{e()}),this.onErrorObservable.addOnce(i=>{t(i)})})}_setState(e){this._state!==e&&(this._state=e,this.onLoaderStateChangedObservable.notifyObservers(this._state),this._log($e[this._state]))}_loadFile(e,t,i,s,n,l){const r=e._loadFile(t,i,o=>{this._onProgress(o,r)},!0,s,n,l);return r.onCompleteObservable.add(()=>{r._lengthComputable=!0,r._total=r._loaded}),this._requests.push(r),r}_onProgress(e,t){if(!this._progressCallback)return;t._lengthComputable=e.lengthComputable,t._loaded=e.loaded,t._total=e.total;let i=!0,s=0,n=0;for(const l of this._requests){if(l._lengthComputable===void 0||l._loaded===void 0||l._total===void 0)return;i=i&&l._lengthComputable,s+=l._loaded,n+=l._total}this._progressCallback({lengthComputable:i,loaded:s,total:i?n:0})}_validate(e,t,i="",s=""){this.validate&&(this._startPerformanceCounter("Validate JSON"),zi.ValidateAsync(t,i,s,n=>this.preprocessUrlAsync(i+n,i).then(l=>e._loadFileAsync(l,void 0,!0,!0).then(r=>new Uint8Array(r,0,r.byteLength)))).then(n=>{this._endPerformanceCounter("Validate JSON"),this.onValidatedObservable.notifyObservers(n),this.onValidatedObservable.clear()},n=>{this._endPerformanceCounter("Validate JSON"),je.Warn(`Failed to validate: ${n.message}`),this.onValidatedObservable.clear()}))}_getLoader(e){const t=e.json.asset||{};this._log(`Asset version: ${t.version}`),t.minVersion&&this._log(`Asset minimum version: ${t.minVersion}`),t.generator&&this._log(`Asset generator: ${t.generator}`);const i=nt._parseVersion(t.version);if(!i)throw new Error("Invalid version: "+t.version);if(t.minVersion!==void 0){const l=nt._parseVersion(t.minVersion);if(!l)throw new Error("Invalid minimum version: "+t.minVersion);if(nt._compareVersion(l,{major:2,minor:0})>0)throw new Error("Incompatible minimum version: "+t.minVersion)}const n={1:nt._CreateGLTF1Loader,2:nt._CreateGLTF2Loader}[i.major];if(!n)throw new Error("Unsupported version: "+t.version);return n(this)}_parseJson(e){this._startPerformanceCounter("Parse JSON"),this._log(`JSON length: ${e.length}`);const t=JSON.parse(e);return this._endPerformanceCounter("Parse JSON"),t}_unpackBinaryAsync(e){return this._startPerformanceCounter("Unpack Binary"),e.loadAsync(20).then(()=>{const t={Magic:1179937895},i=e.readUint32();if(i!==t.Magic)throw new fl("Unexpected magic: "+i,ul.GLTFLoaderUnexpectedMagicError);const s=e.readUint32();this.loggingEnabled&&this._log(`Binary version: ${s}`);const n=e.readUint32();!this.useRangeRequests&&n!==e.buffer.byteLength&&se.Warn(`Length in header does not match actual data length: ${n} != ${e.buffer.byteLength}`);let l;switch(s){case 1:{l=this._unpackBinaryV1Async(e,n);break}case 2:{l=this._unpackBinaryV2Async(e,n);break}default:throw new Error("Unsupported version: "+s)}return this._endPerformanceCounter("Unpack Binary"),l})}_unpackBinaryV1Async(e,t){const i={JSON:0},s=e.readUint32(),n=e.readUint32();if(n!==i.JSON)throw new Error(`Unexpected content format: ${n}`);const l=t-e.byteOffset,r={json:this._parseJson(e.readString(s)),bin:null};if(l!==0){const o=e.byteOffset;r.bin={readAsync:(c,f)=>e.buffer.readAsync(o+c,f),byteLength:l}}return Promise.resolve(r)}_unpackBinaryV2Async(e,t){const i={JSON:1313821514,BIN:5130562},s=e.readUint32();if(e.readUint32()!==i.JSON)throw new Error("First chunk format is not JSON");return e.byteOffset+s===t?e.loadAsync(s).then(()=>({json:this._parseJson(e.readString(s)),bin:null})):e.loadAsync(s+8).then(()=>{const l={json:this._parseJson(e.readString(s)),bin:null},r=()=>{const o=e.readUint32();switch(e.readUint32()){case i.JSON:throw new Error("Unexpected JSON chunk");case i.BIN:{const f=e.byteOffset;l.bin={readAsync:(u,d)=>e.buffer.readAsync(f+u,d),byteLength:o},e.skipBytes(o);break}default:{e.skipBytes(o);break}}return e.byteOffset!==t?e.loadAsync(8).then(r):Promise.resolve(l)};return r()})}static _parseVersion(e){if(e==="1.0"||e==="1.0.1")return{major:1,minor:0};const t=(e+"").match(/^(\d+)\.(\d+)/);return t?{major:parseInt(t[1]),minor:parseInt(t[2])}:null}static _compareVersion(e,t){return e.major>t.major?1:e.major<t.major?-1:e.minor>t.minor?1:e.minor<t.minor?-1:0}_logOpen(e){this._log(e),this._logIndentLevel++}_logClose(){--this._logIndentLevel}_logEnabled(e){const t=nt._logSpaces.substring(0,this._logIndentLevel*2);se.Log(`${t}${e}`)}_logDisabled(e){}_startPerformanceCounterEnabled(e){je.StartPerformanceCounter(e)}_startPerformanceCounterDisabled(e){}_endPerformanceCounterEnabled(e){je.EndPerformanceCounter(e)}_endPerformanceCounterDisabled(e){}}nt.IncrementalLoading=!0,nt.HomogeneousCoordinates=!1,nt._logSpaces="                                ";let fc=!1;function pd(){fc||(fc=!0,qu(new nt))}const Is=new Map,Ed=Is;function Td(a,e,t){uc(a)&&se.Warn(`Extension with the name '${a}' already exists`),Is.set(a,{isGLTFExtension:e,factory:t})}function uc(a){return Is.delete(a)}class I{}I.AUTOSAMPLERSUFFIX="Sampler",I.DISABLEUA="#define DISABLE_UNIFORMITY_ANALYSIS",I.ALPHA_DISABLE=0,I.ALPHA_ADD=1,I.ALPHA_COMBINE=2,I.ALPHA_SUBTRACT=3,I.ALPHA_MULTIPLY=4,I.ALPHA_MAXIMIZED=5,I.ALPHA_ONEONE=6,I.ALPHA_PREMULTIPLIED=7,I.ALPHA_PREMULTIPLIED_PORTERDUFF=8,I.ALPHA_INTERPOLATE=9,I.ALPHA_SCREENMODE=10,I.ALPHA_ONEONE_ONEONE=11,I.ALPHA_ALPHATOCOLOR=12,I.ALPHA_REVERSEONEMINUS=13,I.ALPHA_SRC_DSTONEMINUSSRCALPHA=14,I.ALPHA_ONEONE_ONEZERO=15,I.ALPHA_EXCLUSION=16,I.ALPHA_LAYER_ACCUMULATE=17,I.ALPHA_MIN=18,I.ALPHA_MAX=19,I.ALPHA_DUAL_SRC0_ADD_SRC1xDST=20,I.ALPHA_REPLACE_COLOR=21,I.ALPHA_EQUATION_ADD=0,I.ALPHA_EQUATION_SUBSTRACT=1,I.ALPHA_EQUATION_REVERSE_SUBTRACT=2,I.ALPHA_EQUATION_MAX=3,I.ALPHA_EQUATION_MIN=4,I.ALPHA_EQUATION_DARKEN=5,I.DELAYLOADSTATE_NONE=0,I.DELAYLOADSTATE_LOADED=1,I.DELAYLOADSTATE_LOADING=2,I.DELAYLOADSTATE_NOTLOADED=4,I.NEVER=512,I.ALWAYS=519,I.LESS=513,I.EQUAL=514,I.LEQUAL=515,I.GREATER=516,I.GEQUAL=518,I.NOTEQUAL=517,I.KEEP=7680,I.ZERO=0,I.REPLACE=7681,I.INCR=7682,I.DECR=7683,I.INVERT=5386,I.INCR_WRAP=34055,I.DECR_WRAP=34056,I.TEXTURE_CLAMP_ADDRESSMODE=0,I.TEXTURE_WRAP_ADDRESSMODE=1,I.TEXTURE_MIRROR_ADDRESSMODE=2,I.TEXTURE_REPETITION_NONE=0,I.TEXTURE_REPETITION_NOISE_BLEND=1,I.TEXTURE_REPETITION_HEX_TILING=2,I.TEXTURE_REPETITION_TILE_RANDOMIZATION=3,I.TEXTURE_REPETITION_VORONOI_BOMBING=4,I.TEXTURE_CREATIONFLAG_STORAGE=1,I.TEXTURE_CREATIONFLAG_SAMPLED_DATA_ONLY=2,I.TEXTUREFORMAT_ALPHA=0,I.TEXTUREFORMAT_LUMINANCE=1,I.TEXTUREFORMAT_LUMINANCE_ALPHA=2,I.TEXTUREFORMAT_RGB=4,I.TEXTUREFORMAT_RGBA=5,I.TEXTUREFORMAT_RED=6,I.TEXTUREFORMAT_R=6,I.TEXTUREFORMAT_R16_UNORM=33322,I.TEXTUREFORMAT_RG16_UNORM=33324,I.TEXTUREFORMAT_RGB16_UNORM=32852,I.TEXTUREFORMAT_RGBA16_UNORM=32859,I.TEXTUREFORMAT_R16_SNORM=36760,I.TEXTUREFORMAT_RG16_SNORM=36761,I.TEXTUREFORMAT_RGB16_SNORM=36762,I.TEXTUREFORMAT_RGBA16_SNORM=36763,I.TEXTUREFORMAT_RG=7,I.TEXTUREFORMAT_RED_INTEGER=8,I.TEXTUREFORMAT_R_INTEGER=8,I.TEXTUREFORMAT_RG_INTEGER=9,I.TEXTUREFORMAT_RGB_INTEGER=10,I.TEXTUREFORMAT_RGBA_INTEGER=11,I.TEXTUREFORMAT_BGRA=12,I.TEXTUREFORMAT_DEPTH24_STENCIL8=13,I.TEXTUREFORMAT_DEPTH32_FLOAT=14,I.TEXTUREFORMAT_DEPTH16=15,I.TEXTUREFORMAT_DEPTH24=16,I.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8=17,I.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8=18,I.TEXTUREFORMAT_STENCIL8=19,I.TEXTUREFORMAT_UNDEFINED=4294967295,I.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM=36492,I.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM=36493,I.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT=36495,I.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT=36494,I.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5=33779,I.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT=35919,I.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3=33778,I.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT=35918,I.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1=33777,I.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1=33776,I.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT=35917,I.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT=35916,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4=37808,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4=37809,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5=37810,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5=37811,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6=37812,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5=37813,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6=37814,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8=37815,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5=37816,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6=37817,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8=37818,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10=37819,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10=37820,I.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12=37821,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR=37840,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR=37841,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR=37842,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR=37843,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR=37844,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR=37845,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR=37846,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR=37847,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR=37848,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR=37849,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR=37850,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR=37851,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR=37852,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR=37853,I.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL=36196,I.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2=37492,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2=37493,I.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2=37494,I.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2=37495,I.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC=37496,I.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC=37497,I.TEXTURETYPE_UNSIGNED_BYTE=0,I.TEXTURETYPE_UNSIGNED_INT=0,I.TEXTURETYPE_FLOAT=1,I.TEXTURETYPE_HALF_FLOAT=2,I.TEXTURETYPE_BYTE=3,I.TEXTURETYPE_SHORT=4,I.TEXTURETYPE_UNSIGNED_SHORT=5,I.TEXTURETYPE_INT=6,I.TEXTURETYPE_UNSIGNED_INTEGER=7,I.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4=8,I.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1=9,I.TEXTURETYPE_UNSIGNED_SHORT_5_6_5=10,I.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV=11,I.TEXTURETYPE_UNSIGNED_INT_24_8=12,I.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV=13,I.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV=14,I.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV=15,I.TEXTURETYPE_UNDEFINED=16,I.TEXTURE_2D=3553,I.TEXTURE_2D_ARRAY=35866,I.TEXTURE_CUBE_MAP=34067,I.TEXTURE_CUBE_MAP_ARRAY=3735928559,I.TEXTURE_3D=32879,I.TEXTURE_NEAREST_SAMPLINGMODE=1,I.TEXTURE_NEAREST_NEAREST=1,I.TEXTURE_BILINEAR_SAMPLINGMODE=2,I.TEXTURE_LINEAR_LINEAR=2,I.TEXTURE_TRILINEAR_SAMPLINGMODE=3,I.TEXTURE_LINEAR_LINEAR_MIPLINEAR=3,I.TEXTURE_NEAREST_NEAREST_MIPNEAREST=4,I.TEXTURE_NEAREST_LINEAR_MIPNEAREST=5,I.TEXTURE_NEAREST_LINEAR_MIPLINEAR=6,I.TEXTURE_NEAREST_LINEAR=7,I.TEXTURE_NEAREST_NEAREST_MIPLINEAR=8,I.TEXTURE_LINEAR_NEAREST_MIPNEAREST=9,I.TEXTURE_LINEAR_NEAREST_MIPLINEAR=10,I.TEXTURE_LINEAR_LINEAR_MIPNEAREST=11,I.TEXTURE_LINEAR_NEAREST=12,I.TEXTURE_EXPLICIT_MODE=0,I.TEXTURE_SPHERICAL_MODE=1,I.TEXTURE_PLANAR_MODE=2,I.TEXTURE_CUBIC_MODE=3,I.TEXTURE_PROJECTION_MODE=4,I.TEXTURE_SKYBOX_MODE=5,I.TEXTURE_INVCUBIC_MODE=6,I.TEXTURE_EQUIRECTANGULAR_MODE=7,I.TEXTURE_FIXED_EQUIRECTANGULAR_MODE=8,I.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE=9,I.TEXTURE_FILTERING_QUALITY_OFFLINE=4096,I.TEXTURE_FILTERING_QUALITY_HIGH=64,I.TEXTURE_FILTERING_QUALITY_MEDIUM=16,I.TEXTURE_FILTERING_QUALITY_LOW=8,I.SCALEMODE_FLOOR=1,I.SCALEMODE_NEAREST=2,I.SCALEMODE_CEILING=3,I.MATERIAL_TextureDirtyFlag=1,I.MATERIAL_LightDirtyFlag=2,I.MATERIAL_FresnelDirtyFlag=4,I.MATERIAL_AttributesDirtyFlag=8,I.MATERIAL_MiscDirtyFlag=16,I.MATERIAL_PrePassDirtyFlag=32,I.MATERIAL_ImageProcessingDirtyFlag=64,I.MATERIAL_AllDirtyFlag=127,I.MATERIAL_TriangleFillMode=0,I.MATERIAL_WireFrameFillMode=1,I.MATERIAL_PointFillMode=2,I.MATERIAL_PointListDrawMode=3,I.MATERIAL_LineListDrawMode=4,I.MATERIAL_LineLoopDrawMode=5,I.MATERIAL_LineStripDrawMode=6,I.MATERIAL_TriangleStripDrawMode=7,I.MATERIAL_TriangleFanDrawMode=8,I.MATERIAL_ClockWiseSideOrientation=0,I.MATERIAL_CounterClockWiseSideOrientation=1,I.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR=0,I.MATERIAL_DIFFUSE_MODEL_BURLEY=1,I.MATERIAL_DIFFUSE_MODEL_LAMBERT=2,I.MATERIAL_DIFFUSE_MODEL_LEGACY=3,I.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF=0,I.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR=1,I.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF=0,I.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR=1,I.ACTION_NothingTrigger=0,I.ACTION_OnPickTrigger=1,I.ACTION_OnLeftPickTrigger=2,I.ACTION_OnRightPickTrigger=3,I.ACTION_OnCenterPickTrigger=4,I.ACTION_OnPickDownTrigger=5,I.ACTION_OnDoublePickTrigger=6,I.ACTION_OnPickUpTrigger=7,I.ACTION_OnPickOutTrigger=16,I.ACTION_OnLongPressTrigger=8,I.ACTION_OnPointerOverTrigger=9,I.ACTION_OnPointerOutTrigger=10,I.ACTION_OnEveryFrameTrigger=11,I.ACTION_OnIntersectionEnterTrigger=12,I.ACTION_OnIntersectionExitTrigger=13,I.ACTION_OnKeyDownTrigger=14,I.ACTION_OnKeyUpTrigger=15,I.PARTICLES_BILLBOARDMODE_Y=2,I.PARTICLES_BILLBOARDMODE_ALL=7,I.PARTICLES_BILLBOARDMODE_STRETCHED=8,I.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL=9,I.MESHES_CULLINGSTRATEGY_STANDARD=0,I.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY=1,I.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION=2,I.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY=3,I.SCENELOADER_NO_LOGGING=0,I.SCENELOADER_MINIMAL_LOGGING=1,I.SCENELOADER_SUMMARY_LOGGING=2,I.SCENELOADER_DETAILED_LOGGING=3,I.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE=0,I.PREPASS_POSITION_TEXTURE_TYPE=1,I.PREPASS_VELOCITY_TEXTURE_TYPE=2,I.PREPASS_REFLECTIVITY_TEXTURE_TYPE=3,I.PREPASS_COLOR_TEXTURE_TYPE=4,I.PREPASS_DEPTH_TEXTURE_TYPE=5,I.PREPASS_NORMAL_TEXTURE_TYPE=6,I.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE=7,I.PREPASS_WORLD_NORMAL_TEXTURE_TYPE=8,I.PREPASS_LOCAL_POSITION_TEXTURE_TYPE=9,I.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE=10,I.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE=11,I.PREPASS_ALBEDO_TEXTURE_TYPE=12,I.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE=13,I.PREPASS_IRRADIANCE_TEXTURE_TYPE=14,I.PREPASS_OBJECT_ID_TEXTURE_TYPE=15,I.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE=16,I.BUFFER_CREATIONFLAG_READ=1,I.BUFFER_CREATIONFLAG_WRITE=2,I.BUFFER_CREATIONFLAG_READWRITE=3,I.BUFFER_CREATIONFLAG_UNIFORM=4,I.BUFFER_CREATIONFLAG_VERTEX=8,I.BUFFER_CREATIONFLAG_INDEX=16,I.BUFFER_CREATIONFLAG_STORAGE=32,I.BUFFER_CREATIONFLAG_INDIRECT=64,I.RENDERPASS_MAIN=0,I.INPUT_ALT_KEY=18,I.INPUT_CTRL_KEY=17,I.INPUT_META_KEY1=91,I.INPUT_META_KEY2=92,I.INPUT_META_KEY3=93,I.INPUT_SHIFT_KEY=16,I.SNAPSHOTRENDERING_STANDARD=0,I.SNAPSHOTRENDERING_FAST=1,I.PERSPECTIVE_CAMERA=0,I.ORTHOGRAPHIC_CAMERA=1,I.FOVMODE_VERTICAL_FIXED=0,I.FOVMODE_HORIZONTAL_FIXED=1,I.RIG_MODE_NONE=0,I.RIG_MODE_STEREOSCOPIC_ANAGLYPH=10,I.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL=11,I.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED=12,I.RIG_MODE_STEREOSCOPIC_OVERUNDER=13,I.RIG_MODE_STEREOSCOPIC_INTERLACED=14,I.RIG_MODE_VR=20,I.RIG_MODE_CUSTOM=22,I.MAX_SUPPORTED_UV_SETS=6,I.GL_ALPHA_EQUATION_ADD=32774,I.GL_ALPHA_EQUATION_MIN=32775,I.GL_ALPHA_EQUATION_MAX=32776,I.GL_ALPHA_EQUATION_SUBTRACT=32778,I.GL_ALPHA_EQUATION_REVERSE_SUBTRACT=32779,I.GL_ALPHA_FUNCTION_SRC=768,I.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR=769,I.GL_ALPHA_FUNCTION_SRC_ALPHA=770,I.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA=771,I.GL_ALPHA_FUNCTION_DST_ALPHA=772,I.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA=773,I.GL_ALPHA_FUNCTION_DST_COLOR=774,I.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR=775,I.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED=776,I.GL_ALPHA_FUNCTION_CONSTANT_COLOR=32769,I.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR=32770,I.GL_ALPHA_FUNCTION_CONSTANT_ALPHA=32771,I.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA=32772,I.GL_ALPHA_FUNCTION_SRC1_COLOR=35065,I.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR=35066,I.GL_ALPHA_FUNCTION_SRC1_ALPHA=34185,I.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA=35067,I.SnippetUrl="https://snippet.babylonjs.com",I.FOGMODE_NONE=0,I.FOGMODE_EXP=1,I.FOGMODE_EXP2=2,I.FOGMODE_LINEAR=3,I.BYTE=5120,I.UNSIGNED_BYTE=5121,I.SHORT=5122,I.UNSIGNED_SHORT=5123,I.INT=5124,I.UNSIGNED_INT=5125,I.FLOAT=5126,I.HALF_FLOAT=5131,I.PositionKind="position",I.NormalKind="normal",I.TangentKind="tangent",I.UVKind="uv",I.UV2Kind="uv2",I.UV3Kind="uv3",I.UV4Kind="uv4",I.UV5Kind="uv5",I.UV6Kind="uv6",I.ColorKind="color",I.ColorInstanceKind="instanceColor",I.MatricesIndicesKind="matricesIndices",I.MatricesWeightsKind="matricesWeights",I.MatricesIndicesExtraKind="matricesIndicesExtra",I.MatricesWeightsExtraKind="matricesWeightsExtra",I.ANIMATIONTYPE_FLOAT=0,I.ANIMATIONTYPE_VECTOR3=1,I.ANIMATIONTYPE_QUATERNION=2,I.ANIMATIONTYPE_MATRIX=3,I.ANIMATIONTYPE_COLOR3=4,I.ANIMATIONTYPE_COLOR4=7,I.ANIMATIONTYPE_VECTOR2=5,I.ANIMATIONTYPE_SIZE=6,I.ShadowMinZ=0,I.ShadowMaxZ=1e4,I.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL=0,I.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL=1;let Ad=(()=>{var a;let e=ts,t=[],i,s,n,l;return a=class extends e{constructor(){super(...arguments),this._position=v(this,t),this._needProjectionMatrixCompute=!0,this._viewMatrix=$.Identity(),this._projectionMatrix=$.Identity()}_setPosition(o){this._position=o}get position(){return this._position}set position(o){this._setPosition(o)}_setDirection(o){this._direction=o}get direction(){return this._direction}set direction(o){this._setDirection(o)}get shadowMinZ(){return this._shadowMinZ}set shadowMinZ(o){this._shadowMinZ=o,this.forceProjectionMatrixCompute()}get shadowMaxZ(){return this._shadowMaxZ}set shadowMaxZ(o){this._shadowMaxZ=o,this.forceProjectionMatrixCompute()}computeTransformedInformation(){return this.parent&&this.parent.getWorldMatrix?(this.transformedPosition||(this.transformedPosition=G.Zero()),G.TransformCoordinatesToRef(this.position,this.parent.getWorldMatrix(),this.transformedPosition),this.direction&&(this.transformedDirection||(this.transformedDirection=G.Zero()),G.TransformNormalToRef(this.direction,this.parent.getWorldMatrix(),this.transformedDirection)),!0):!1}getDepthScale(){return 50}getShadowDirection(o){return this.transformedDirection?this.transformedDirection:this.direction}getAbsolutePosition(){return this.transformedPosition?this.transformedPosition:this.position}setDirectionToTarget(o){return this.direction=G.Normalize(o.subtract(this.position)),this.direction}getRotation(){this.direction.normalize();const o=G.Cross(this.direction,ml.Y),c=G.Cross(o,this.direction);return G.RotationFromAxis(o,c,this.direction)}needCube(){return!1}needProjectionMatrixCompute(){return this._needProjectionMatrixCompute}forceProjectionMatrixCompute(){this._needProjectionMatrixCompute=!0}_initCache(){super._initCache(),this._cache.position=G.Zero()}_isSynchronized(){return!!this._cache.position.equals(this.position)}computeWorldMatrix(o){return!o&&this.isSynchronized()?(this._currentRenderId=this.getScene().getRenderId(),this._worldMatrix):(this._updateCache(),this._cache.position.copyFrom(this.position),this._worldMatrix||(this._worldMatrix=$.Identity()),$.TranslationToRef(this.position.x,this.position.y,this.position.z,this._worldMatrix),this.parent&&this.parent.getWorldMatrix&&(this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(),this._worldMatrix),this._markSyncedWithParent()),this._worldMatrixDeterminantIsDirty=!0,this._worldMatrix)}getDepthMinZ(o){return this.shadowMinZ!==void 0?this.shadowMinZ:o?.minZ||0}getDepthMaxZ(o){return this.shadowMaxZ!==void 0?this.shadowMaxZ:o?.maxZ||1e4}setShadowProjectionMatrix(o,c,f){return this.customProjectionMatrixBuilder?this.customProjectionMatrixBuilder(c,f,o):this._setDefaultShadowProjectionMatrix(o,c,f),this}_syncParentEnabledState(){super._syncParentEnabledState(),(!this.parent||!this.parent.getWorldMatrix)&&(this.transformedPosition=null,this.transformedDirection=null)}getViewMatrix(o){const c=te.Vector3[0];let f=this.position;this.computeTransformedInformation()&&(f=this.transformedPosition),G.NormalizeToRef(this.getShadowDirection(o),c),Math.abs(G.Dot(c,G.Up()))===1&&(c.z=1e-13);const u=te.Vector3[1];return f.addToRef(c,u),$.LookAtLHToRef(f,u,G.Up(),this._viewMatrix),this._viewMatrix}getProjectionMatrix(o,c){return this.setShadowProjectionMatrix(this._projectionMatrix,o??this._viewMatrix,c??[]),this._projectionMatrix}},(()=>{const r=typeof Symbol=="function"&&Symbol.metadata?Object.create(e[Symbol.metadata]??null):void 0;i=[Tl()],s=[Tl()],n=[k()],l=[k()],O(a,null,i,{kind:"getter",name:"position",static:!1,private:!1,access:{has:o=>"position"in o,get:o=>o.position},metadata:r},null,t),O(a,null,s,{kind:"getter",name:"direction",static:!1,private:!1,access:{has:o=>"direction"in o,get:o=>o.direction},metadata:r},null,t),O(a,null,n,{kind:"getter",name:"shadowMinZ",static:!1,private:!1,access:{has:o=>"shadowMinZ"in o,get:o=>o.shadowMinZ},metadata:r},null,t),O(a,null,l,{kind:"getter",name:"shadowMaxZ",static:!1,private:!1,access:{has:o=>"shadowMaxZ"in o,get:o=>o.shadowMaxZ},metadata:r},null,t),r&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:r})})(),a})(),Wt=(()=>{var a;let e=Ad,t=[],i,s,n,l,r=[],o=[],c,f,u,d,_=[],g=[];return a=class extends e{get iesProfileTexture(){return this._iesProfileTexture}set iesProfileTexture(m){this._iesProfileTexture!==m&&(this._iesProfileTexture=m,this._iesProfileTexture&&a._IsTexture(this._iesProfileTexture)&&this._iesProfileTexture.onLoadObservable.addOnce(()=>{this._markMeshesAsLightDirty()}))}get angle(){return this._angle}set angle(m){this._angle=m,this._cosHalfAngle=Math.cos(m*.5),this._projectionTextureProjectionLightDirty=!0,this.forceProjectionMatrixCompute(),this._computeAngleValues()}get innerAngle(){return this._innerAngle}set innerAngle(m){this._innerAngle=m,this._computeAngleValues()}get shadowAngleScale(){return this._shadowAngleScale}set shadowAngleScale(m){this._shadowAngleScale=m,this.forceProjectionMatrixCompute()}get projectionTextureMatrix(){return this._projectionTextureMatrix}get projectionTextureLightNear(){return this._projectionTextureLightNear}set projectionTextureLightNear(m){this._projectionTextureLightNear=m,this._projectionTextureProjectionLightDirty=!0}get projectionTextureLightFar(){return this._projectionTextureLightFar}set projectionTextureLightFar(m){this._projectionTextureLightFar=m,this._projectionTextureProjectionLightDirty=!0}get projectionTextureUpDirection(){return this._projectionTextureUpDirection}set projectionTextureUpDirection(m){this._projectionTextureUpDirection=m,this._projectionTextureViewLightDirty=!0}get projectionTexture(){return this._projectionTexture}set projectionTexture(m){this._projectionTexture!==m&&(this._projectionTexture=m,this._projectionTextureDirty=!0,this._projectionTexture&&!this._projectionTexture.isReady()&&(a._IsProceduralTexture(this._projectionTexture)?this._projectionTexture.getEffect().executeWhenCompiled(()=>{this._markMeshesAsLightDirty()}):a._IsTexture(this._projectionTexture)&&this._projectionTexture.onLoadObservable.addOnce(()=>{this._markMeshesAsLightDirty()})))}static _IsProceduralTexture(m){return m.onGeneratedObservable!==void 0}static _IsTexture(m){return m.onLoadObservable!==void 0}get projectionTextureProjectionLightMatrix(){return this._projectionTextureProjectionLightMatrix}set projectionTextureProjectionLightMatrix(m){this._projectionTextureProjectionLightMatrix=m,this._projectionTextureProjectionLightDirty=!1,this._projectionTextureDirty=!0}constructor(m,S,C,p,M,R,b){super(m,R,b),this._angle=v(this,t),this._innerAngle=0,this._iesProfileTexture=null,this.exponent=v(this,r,void 0),this._projectionTextureMatrix=(v(this,o),$.Zero()),this._projectionTextureLightNear=1e-6,this._projectionTextureLightFar=1e3,this._projectionTextureUpDirection=G.Up(),this._projectionTexture=v(this,_,void 0),this._projectionTextureViewLightDirty=(v(this,g),!0),this._projectionTextureProjectionLightDirty=!0,this._projectionTextureDirty=!0,this._projectionTextureViewTargetVector=G.Zero(),this._projectionTextureViewLightMatrix=$.Zero(),this._projectionTextureProjectionLightMatrix=$.Zero(),this._projectionTextureScalingMatrix=$.FromValues(.5,0,0,0,0,.5,0,0,0,0,.5,0,.5,.5,.5,1),this.position=S,this.direction=C,this.angle=p,this.exponent=M}getClassName(){return"SpotLight"}getTypeID(){return ts.LIGHTTYPEID_SPOTLIGHT}_setDirection(m){super._setDirection(m),this._projectionTextureViewLightDirty=!0}_setPosition(m){super._setPosition(m),this._projectionTextureViewLightDirty=!0}_setDefaultShadowProjectionMatrix(m,S,C){const p=this.getScene().activeCamera;if(!p)return;this._shadowAngleScale=this._shadowAngleScale||1;const M=this._shadowAngleScale*this._angle,R=this.shadowMinZ!==void 0?this.shadowMinZ:p.minZ,b=this.shadowMaxZ!==void 0?this.shadowMaxZ:p.maxZ,D=this.getScene().getEngine().useReverseDepthBuffer;$.PerspectiveFovLHToRef(M,1,D?b:R,D?R:b,m,!0,this._scene.getEngine().isNDCHalfZRange,void 0,D)}_computeProjectionTextureViewLightMatrix(){this._projectionTextureViewLightDirty=!1,this._projectionTextureDirty=!0,this.getAbsolutePosition().addToRef(this.getShadowDirection(),this._projectionTextureViewTargetVector),$.LookAtLHToRef(this.getAbsolutePosition(),this._projectionTextureViewTargetVector,this._projectionTextureUpDirection,this._projectionTextureViewLightMatrix)}_computeProjectionTextureProjectionLightMatrix(){this._projectionTextureProjectionLightDirty=!1,this._projectionTextureDirty=!0;const m=this.projectionTextureLightFar,S=this.projectionTextureLightNear,C=m/(m-S),p=-C*S,M=1/Math.tan(this._angle/2);$.FromValuesToRef(M/1,0,0,0,0,M,0,0,0,0,C,1,0,0,p,0,this._projectionTextureProjectionLightMatrix)}_computeProjectionTextureMatrix(){if(this._projectionTextureDirty=!1,this._projectionTextureViewLightMatrix.multiplyToRef(this._projectionTextureProjectionLightMatrix,this._projectionTextureMatrix),this._projectionTexture instanceof ge){const m=this._projectionTexture.uScale/2,S=this._projectionTexture.vScale/2;$.FromValuesToRef(m,0,0,0,0,S,0,0,0,0,.5,0,.5,.5,.5,1,this._projectionTextureScalingMatrix)}this._projectionTextureMatrix.multiplyToRef(this._projectionTextureScalingMatrix,this._projectionTextureMatrix)}_buildUniformLayout(){this._uniformBuffer.addUniform("vLightData",4),this._uniformBuffer.addUniform("vLightDiffuse",4),this._uniformBuffer.addUniform("vLightSpecular",4),this._uniformBuffer.addUniform("vLightDirection",3),this._uniformBuffer.addUniform("vLightFalloff",4),this._uniformBuffer.addUniform("shadowsInfo",3),this._uniformBuffer.addUniform("depthValues",2),this._uniformBuffer.create()}_computeAngleValues(){this._lightAngleScale=1/Math.max(.001,Math.cos(this._innerAngle*.5)-this._cosHalfAngle),this._lightAngleOffset=-this._cosHalfAngle*this._lightAngleScale}transferTexturesToEffect(m,S){return this.projectionTexture&&this.projectionTexture.isReady()&&(this._projectionTextureViewLightDirty&&this._computeProjectionTextureViewLightMatrix(),this._projectionTextureProjectionLightDirty&&this._computeProjectionTextureProjectionLightMatrix(),this._projectionTextureDirty&&this._computeProjectionTextureMatrix(),m.setMatrix("textureProjectionMatrix"+S,this._projectionTextureMatrix),m.setTexture("projectionLightTexture"+S,this.projectionTexture)),this._iesProfileTexture&&this._iesProfileTexture.isReady()&&m.setTexture("iesLightTexture"+S,this._iesProfileTexture),this}transferToEffect(m,S){let C;const p=this._scene.floatingOriginOffset;return this.computeTransformedInformation()?(this._uniformBuffer.updateFloat4("vLightData",this.transformedPosition.x-p.x,this.transformedPosition.y-p.y,this.transformedPosition.z-p.z,this.exponent,S),C=G.Normalize(this.transformedDirection)):(this._uniformBuffer.updateFloat4("vLightData",this.position.x-p.x,this.position.y-p.y,this.position.z-p.z,this.exponent,S),C=G.Normalize(this.direction)),this._uniformBuffer.updateFloat4("vLightDirection",C.x,C.y,C.z,this._cosHalfAngle,S),this._uniformBuffer.updateFloat4("vLightFalloff",this.range,this._inverseSquaredRange,this._lightAngleScale,this._lightAngleOffset,S),this}transferToNodeMaterialEffect(m,S){let C;return this.computeTransformedInformation()?C=G.Normalize(this.transformedDirection):C=G.Normalize(this.direction),this.getScene().useRightHandedSystem?m.setFloat3(S,-C.x,-C.y,-C.z):m.setFloat3(S,C.x,C.y,C.z),this}dispose(){super.dispose(),this._projectionTexture&&this._projectionTexture.dispose(),this._iesProfileTexture&&(this._iesProfileTexture.dispose(),this._iesProfileTexture=null)}getDepthMinZ(m){const S=this._scene.getEngine(),C=this.shadowMinZ!==void 0?this.shadowMinZ:m?.minZ??0;return S.useReverseDepthBuffer&&S.isNDCHalfZRange?C:this._scene.getEngine().isNDCHalfZRange?0:C}getDepthMaxZ(m){const S=this._scene.getEngine(),C=this.shadowMaxZ!==void 0?this.shadowMaxZ:m?.maxZ??1e4;return S.useReverseDepthBuffer&&S.isNDCHalfZRange?0:C}areLightTexturesReady(){return!(this._projectionTexture&&!this._projectionTexture.isReadyOrNotBlocking()||this._iesProfileTexture&&!this._iesProfileTexture.isReadyOrNotBlocking())}prepareLightSpecificDefines(m,S){m["SPOTLIGHT"+S]=!0,m["PROJECTEDLIGHTTEXTURE"+S]=!!(this.projectionTexture&&this.projectionTexture.isReady()),m["IESLIGHTTEXTURE"+S]=!!(this._iesProfileTexture&&this._iesProfileTexture.isReady())}},(()=>{const E=typeof Symbol=="function"&&Symbol.metadata?Object.create(e[Symbol.metadata]??null):void 0;i=[k()],s=[k()],n=[k()],l=[k()],c=[k()],f=[k()],u=[k()],d=[Te("projectedLightTexture")],O(a,null,i,{kind:"getter",name:"angle",static:!1,private:!1,access:{has:m=>"angle"in m,get:m=>m.angle},metadata:E},null,t),O(a,null,s,{kind:"getter",name:"innerAngle",static:!1,private:!1,access:{has:m=>"innerAngle"in m,get:m=>m.innerAngle},metadata:E},null,t),O(a,null,n,{kind:"getter",name:"shadowAngleScale",static:!1,private:!1,access:{has:m=>"shadowAngleScale"in m,get:m=>m.shadowAngleScale},metadata:E},null,t),O(a,null,c,{kind:"getter",name:"projectionTextureLightNear",static:!1,private:!1,access:{has:m=>"projectionTextureLightNear"in m,get:m=>m.projectionTextureLightNear},metadata:E},null,t),O(a,null,f,{kind:"getter",name:"projectionTextureLightFar",static:!1,private:!1,access:{has:m=>"projectionTextureLightFar"in m,get:m=>m.projectionTextureLightFar},metadata:E},null,t),O(a,null,u,{kind:"getter",name:"projectionTextureUpDirection",static:!1,private:!1,access:{has:m=>"projectionTextureUpDirection"in m,get:m=>m.projectionTextureUpDirection},metadata:E},null,t),O(null,null,l,{kind:"field",name:"exponent",static:!1,private:!1,access:{has:m=>"exponent"in m,get:m=>m.exponent,set:(m,S)=>{m.exponent=S}},metadata:E},r,o),O(null,null,d,{kind:"field",name:"_projectionTexture",static:!1,private:!1,access:{has:m=>"_projectionTexture"in m,get:m=>m._projectionTexture,set:(m,S)=>{m._projectionTexture=S}},metadata:E},_,g),E&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:E})})(),a})();class vt{constructor(e){this.value=this._toInt(e)}clone(){return new vt(this.value)}_toInt(e){return e|0}add(e){return new vt(this.value+e.value)}subtract(e){return new vt(this.value-e.value)}multiply(e){return new vt(Math.imul(this.value,e.value))}divide(e){return new vt(this.value/e.value)}getClassName(){return vt.ClassName}equals(e){return this.value===e.value}static FromValue(e){return new vt(e)}toString(){return this.value.toString()}}vt.ClassName="FlowGraphInteger";class Id{constructor(e,t){this._light=e,this.animations=[],this._aspect=e.height===0?t.rect?.aspect??1:e.width/e.height,this._sizeScale=t.type==="disk"?Math.sqrt(Math.PI)/2:1}get size(){return this._light.height/this._sizeScale}set size(e){const t=this.aspect;this._light.height=e*this._sizeScale,this._light.width=this._light.height*t}get aspect(){return this._light.height!==0&&(this._aspect=this._light.width/this._light.height),this._aspect}set aspect(e){this._aspect=e,this._light.width=this._light.height*e}}const hc=new WeakMap;function zt(a){const e=a._babylonLight;if(!e)return;let t=hc.get(e);return t||(t=new Id(e,a),hc.set(e,t)),t}function We(a,e){return{type:"FlowGraphInteger",isReadOnly:!0,get:t=>{const i=a(t);return i===void 0?void 0:vt.FromValue(i)},getTarget:e,getPropertyName:[()=>"length"]}}const Sd={length:We(a=>a.length,a=>a.map(e=>e._babylonTransformNode)),__array__:{__target__:!0,translation:{type:"Vector3",get:a=>a._babylonTransformNode?.position,set:(a,e)=>e._babylonTransformNode?.position.copyFrom(a),getTarget:a=>a._babylonTransformNode,getPropertyName:[()=>"position"]},rotation:{type:"Quaternion",get:a=>a._babylonTransformNode?.rotationQuaternion,set:(a,e)=>e._babylonTransformNode?.rotationQuaternion?.copyFrom(a),getTarget:a=>a._babylonTransformNode,getPropertyName:[()=>"rotationQuaternion"]},scale:{type:"Vector3",get:a=>a._babylonTransformNode?.scaling,set:(a,e)=>e._babylonTransformNode?.scaling.copyFrom(a),getTarget:a=>a._babylonTransformNode,getPropertyName:[()=>"scaling"]},weights:{__passThroughTarget__:!0,length:We(a=>{const e=Yt(a);return e?e.mtm.numTargets:a?.mesh!==void 0?a._morphTargetWeights?.length??0:void 0},a=>a?._babylonTransformNode??a?._morphTargetWeights),__array__:{__target__:!0,type:"number",get:(a,e)=>{const t=Yt(a);if(t&&e!==void 0&&e>=0&&e<t.mtm.numTargets)return dc(t.mtm.getTarget(e).influence);if(!t&&e!==void 0)return a?._morphTargetWeights?.[e]},set:(a,e,t)=>{const i=typeof a=="number"?a:typeof a?.value=="number"?a.value:a,s=Yt(e),n=s?.mtm.numTargets??e?._morphTargetWeights?.length??0;if(t===void 0||t<0||t>=n)throw new Error("Morph target weight index is out of range.");if(!s){e._morphTargetWeights[t]=i;return}for(const l of s.meshes){const r=l.morphTargetManager?.getTarget(t);r&&(r.influence=i)}},getTarget:(a,e)=>{const t=Yt(a);return t&&e!==void 0&&e>=0&&e<t.mtm.numTargets?t.mtm.getTarget(e):a?._babylonTransformNode??a?._morphTargetWeights},getPropertyName:[(a,e)=>Yt(a)?"influence":String(e)]},type:"number[]",get:a=>{const e=Yt(a);if(!e)return a?._morphTargetWeights?.slice()??[];const t=[];for(let i=0;i<e.mtm.numTargets;i++)t.push(dc(e.mtm.getTarget(i).influence));return t},getTarget:a=>a?._babylonTransformNode??a?._morphTargetWeights,getPropertyName:[()=>"influence"]},matrix:{type:"Matrix",get:a=>$.Compose(a._babylonTransformNode?.scaling,a._babylonTransformNode?.rotationQuaternion,a._babylonTransformNode?.position),getTarget:a=>a._babylonTransformNode,isReadOnly:!0},globalMatrix:{type:"Matrix",get:a=>{const e=$.Identity();let t=a.parent;for(;t&&t.parent;)t=t.parent;const i=a._babylonTransformNode?.position._isDirty||a._babylonTransformNode?.rotationQuaternion?._isDirty||a._babylonTransformNode?.scaling._isDirty;if(t){const s=t._babylonTransformNode?.computeWorldMatrix(!0).invert();s&&a._babylonTransformNode?.computeWorldMatrix(i)?.multiplyToRef(s,e)}else a._babylonTransformNode&&e.copyFrom(a._babylonTransformNode.computeWorldMatrix(i));return e},getTarget:a=>a._babylonTransformNode,isReadOnly:!0},camera:{type:"string",get:a=>a.camera!==void 0?`/cameras/${a.camera}`:"",getTarget:a=>a,isReadOnly:!0},mesh:{type:"string",get:a=>a.mesh!==void 0?`/meshes/${a.mesh}`:"",getTarget:a=>a,isReadOnly:!0},skin:{type:"string",get:a=>a.skin!==void 0?`/skins/${a.skin}`:"",getTarget:a=>a,isReadOnly:!0},parent:{type:"string",get:a=>a.parent&&a.parent.index!==void 0?`/nodes/${a.parent.index}`:"",getTarget:a=>a,isReadOnly:!0},children:{length:We(a=>a?.length??0,a=>a??[]),__array__:{__target__:!0,type:"string",get:a=>typeof a=="number"?`/nodes/${a}`:"",getTarget:()=>({__nodeIndex:!0}),isReadOnly:!0}},extensions:{EXT_lights_ies:{multiplier:{type:"number",get:a=>a._babylonTransformNode?.getChildren(e=>e instanceof Wt,!0)[0]?.intensity,getTarget:a=>a._babylonTransformNode?.getChildren(e=>e instanceof Wt,!0)[0],set:(a,e)=>{if(e._babylonTransformNode){const t=e._babylonTransformNode.getChildren(i=>i instanceof Wt,!0)[0];t&&(t.intensity=a)}}},color:{type:"Color3",get:a=>a._babylonTransformNode?.getChildren(e=>e instanceof Wt,!0)[0]?.diffuse,getTarget:a=>a._babylonTransformNode?.getChildren(e=>e instanceof Wt,!0)[0],set:(a,e)=>{if(e._babylonTransformNode){const t=e._babylonTransformNode.getChildren(i=>i instanceof Wt,!0)[0];t&&(t.diffuse=a)}}}},KHR_node_visibility:{visible:{type:"boolean",get:a=>a._primitiveBabylonMeshes?a._primitiveBabylonMeshes[0].isVisible:!1,getTarget:()=>{},set:(a,e)=>{e._primitiveBabylonMeshes&&e._primitiveBabylonMeshes.forEach(t=>t.isVisible=a)}}}}}},vd={length:We(a=>a.length,a=>a.map(e=>e._babylonAnimationGroup)),__array__:{__target__:!0,type:"string",get:a=>a&&typeof a.index=="number"?`/animations/${a.index}`:"",getTarget:a=>a._babylonAnimationGroup,isReadOnly:!0}},Rd={length:We(a=>a.length,a=>a.map(e=>e.primitives[0]._instanceData?.babylonSourceMesh)),__array__:{__target__:!0,primitives:{length:We(a=>a?.length??0,a=>a??[]),__array__:{__target__:!0,material:{type:"string",get:a=>a.material!==void 0?`/materials/${a.material}`:"",getTarget:a=>a,isReadOnly:!0}}},weights:{length:We(a=>a?.length??0,a=>a??[]),__array__:{__target__:!0,type:"number",get:a=>a,getTarget:()=>({__weightValue:!0}),isReadOnly:!0}}}},Cd={length:We(a=>a.length,a=>a.map(e=>e._babylonCamera)),__array__:{__target__:!0,orthographic:{xmag:{componentsCount:2,type:"number",get:a=>a._babylonCamera?.orthoRight??0,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.orthoLeft=-a,e._babylonCamera.orthoRight=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"orthoLeft",()=>"orthoRight"]},ymag:{componentsCount:2,type:"number",get:a=>a._babylonCamera?.orthoTop??0,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.orthoBottom=-a,e._babylonCamera.orthoTop=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"orthoBottom",()=>"orthoTop"]},zfar:{type:"number",get:a=>a._babylonCamera?.maxZ,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.maxZ=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"maxZ"]},znear:{type:"number",get:a=>a._babylonCamera?.minZ,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.minZ=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"minZ"]}},perspective:{aspectRatio:{type:"number",get:a=>a._babylonCamera?.getEngine().getAspectRatio(a._babylonCamera),getTarget:a=>a._babylonCamera,getPropertyName:[()=>"aspectRatio"],isReadOnly:!0},yfov:{type:"number",get:a=>a._babylonCamera?.fov,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.fov=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"fov"]},zfar:{type:"number",get:a=>a._babylonCamera?.maxZ,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.maxZ=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"maxZ"]},znear:{type:"number",get:a=>a._babylonCamera?.minZ,set:(a,e)=>{e._babylonCamera&&(e._babylonCamera.minZ=a)},getTarget:a=>a._babylonCamera,getPropertyName:[()=>"minZ"]}}}},xd={length:We(a=>a.length,a=>a.map(e=>J(e))),__array__:{__target__:!0,doubleSided:{type:"boolean",get:(a,e,t)=>!J(a,e,t)?.backFaceCulling,set:pe((a,e)=>{e&&(e.backFaceCulling=!a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"backFaceCulling"]},alphaCutoff:{type:"number",get:(a,e,t)=>J(a,e,t)?.alphaCutOff,set:pe((a,e)=>{e&&(e.alphaCutOff=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"alphaCutOff"]},emissiveFactor:{type:"Color3",get:(a,e,t)=>J(a,e,t).emissiveColor,set:pe((a,e)=>e.emissiveColor.copyFrom(a)),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"emissiveColor"]},emissiveTexture:{extensions:{KHR_texture_transform:Ve("emissiveTexture")}},normalTexture:{scale:{type:"number",get:(a,e,t)=>ns(a,t,"bumpTexture")?.level,set:pe((a,e)=>{const t=ki(e,"bumpTexture");t&&(t.level=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"bumpTexture.level"]},extensions:{KHR_texture_transform:Ve("bumpTexture")}},occlusionTexture:{strength:{type:"number",get:(a,e,t)=>J(a,e,t).ambientTextureStrength,set:pe((a,e)=>{e&&(e.ambientTextureStrength=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"ambientTextureStrength"]},extensions:{KHR_texture_transform:Ve("ambientTexture")}},pbrMetallicRoughness:{baseColorFactor:{type:"Color4",get:(a,e,t)=>{const i=J(a,e,t);return Oe.FromColor3(i.albedoColor,i.alpha)},set:pe((a,e)=>{e.albedoColor.set(a.r,a.g,a.b),e.alpha=a.a}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"albedoColor",()=>"alpha"]},baseColorTexture:{extensions:{KHR_texture_transform:Ve("albedoTexture")}},metallicFactor:{type:"number",get:(a,e,t)=>J(a,e,t).metallic,set:pe((a,e)=>{e&&(e.metallic=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"metallic"]},roughnessFactor:{type:"number",get:(a,e,t)=>J(a,e,t).roughness,set:pe((a,e)=>{e&&(e.roughness=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"roughness"]},metallicRoughnessTexture:{extensions:{KHR_texture_transform:Ve("metallicTexture")}}},extensions:{KHR_materials_anisotropy:{anisotropyStrength:{type:"number",get:(a,e,t)=>J(a,e,t)?.anisotropy?.intensity,set:pe((a,e)=>{e&&(e.anisotropy.intensity=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"anisotropy.intensity"]},anisotropyRotation:{type:"number",get:(a,e,t)=>J(a,e,t)?.anisotropy?.angle,set:pe((a,e)=>{e&&(e.anisotropy.angle=a)}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"anisotropy.angle"]},anisotropyTexture:{extensions:{KHR_texture_transform:Ve("anisotropy","texture")}}},KHR_materials_clearcoat:{clearcoatFactor:{type:"number",get:(a,e,t)=>J(a,e,t).clearCoat.intensity,set:pe((a,e)=>{e.clearCoat.intensity=a}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"clearCoat.intensity"]},clearcoatRoughnessFactor:{type:"number",get:(a,e,t)=>J(a,e,t).clearCoat.roughness,set:pe((a,e)=>{e.clearCoat.roughness=a}),getTarget:(a,e,t)=>J(a,e,t),getPropertyName:[()=>"clearCoat.roughness"]},clearcoatTexture:{extensions:{KHR_texture_transform:Ve("clearCoat","texture")}},clearcoatNormalTexture:{scale:{type:"number",get:(a,e,t)=>J(a,e,t).clearCoat.bumpTexture?.level,getTarget:J,set:pe((a,e)=>e.clearCoat.bumpTexture.level=a)},extensions:{KHR_texture_transform:Ve("clearCoat","bumpTexture")}},clearcoatRoughnessTexture:{extensions:{KHR_texture_transform:Ve("clearCoat","textureRoughness")}}},KHR_materials_dispersion:{dispersion:{type:"number",get:(a,e,t)=>J(a,e,t).subSurface.dispersion,getTarget:J,set:pe((a,e)=>e.subSurface.dispersion=a)}},KHR_materials_emissive_strength:{emissiveStrength:{type:"number",get:(a,e,t)=>J(a,e,t).emissiveIntensity,getTarget:J,set:pe((a,e)=>e.emissiveIntensity=a)}},KHR_materials_ior:{ior:{type:"number",get:(a,e,t)=>J(a,e,t).indexOfRefraction,getTarget:J,set:pe((a,e)=>e.indexOfRefraction=a)}},KHR_materials_iridescence:{iridescenceFactor:{type:"number",get:(a,e,t)=>J(a,e,t).iridescence.intensity,getTarget:J,set:pe((a,e)=>e.iridescence.intensity=a)},iridescenceIor:{type:"number",get:(a,e,t)=>J(a,e,t).iridescence.indexOfRefraction,getTarget:J,set:pe((a,e)=>e.iridescence.indexOfRefraction=a)},iridescenceTexture:{extensions:{KHR_texture_transform:Ve("iridescence","texture")}},iridescenceThicknessMaximum:{type:"number",get:(a,e,t)=>J(a,e,t).iridescence.maximumThickness,getTarget:J,set:pe((a,e)=>e.iridescence.maximumThickness=a)},iridescenceThicknessMinimum:{type:"number",get:(a,e,t)=>J(a,e,t).iridescence.minimumThickness,getTarget:J,set:pe((a,e)=>e.iridescence.minimumThickness=a)},iridescenceThicknessTexture:{extensions:{KHR_texture_transform:Ve("iridescence","thicknessTexture")}}},KHR_materials_sheen:{sheenColorFactor:{type:"Color3",get:(a,e,t)=>J(a,e,t).sheen.color,getTarget:J,set:pe((a,e)=>e.sheen.color.copyFrom(a))},sheenColorTexture:{extensions:{KHR_texture_transform:Ve("sheen","texture")}},sheenRoughnessFactor:{type:"number",get:(a,e,t)=>J(a,e,t).sheen.roughness??0,getTarget:J,set:pe((a,e)=>e.sheen.roughness=a),getPropertyName:[()=>"sheen.roughness"]},sheenRoughnessTexture:{extensions:{KHR_texture_transform:Ve("sheen","textureRoughness")}}},KHR_materials_specular:{specularFactor:{type:"number",get:(a,e,t)=>J(a,e,t).metallicF0Factor,getTarget:J,set:pe((a,e)=>e.metallicF0Factor=a),getPropertyName:[()=>"metallicF0Factor"]},specularColorFactor:{type:"Color3",get:(a,e,t)=>J(a,e,t).metallicReflectanceColor,getTarget:J,set:pe((a,e)=>e.metallicReflectanceColor.copyFrom(a)),getPropertyName:[()=>"metallicReflectanceColor"]},specularTexture:{extensions:{KHR_texture_transform:Ve("metallicReflectanceTexture")}},specularColorTexture:{extensions:{KHR_texture_transform:Ve("reflectanceTexture")}}},KHR_materials_transmission:{transmissionFactor:{type:"number",get:(a,e,t)=>J(a,e,t).subSurface.refractionIntensity,getTarget:J,set:pe((a,e)=>e.subSurface.refractionIntensity=a),getPropertyName:[()=>"subSurface.refractionIntensity"]},transmissionTexture:{extensions:{KHR_texture_transform:Ve("subSurface","refractionIntensityTexture",{extensionKey:"KHR_materials_transmission",texturePath:["transmissionTexture"]})}}},KHR_materials_diffuse_transmission:{diffuseTransmissionFactor:{type:"number",get:(a,e,t)=>J(a,e,t).subSurface.translucencyIntensity,getTarget:J,set:pe((a,e)=>e.subSurface.translucencyIntensity=a)},diffuseTransmissionTexture:{extensions:{KHR_texture_transform:Ve("subSurface","translucencyIntensityTexture",{extensionKey:"KHR_materials_diffuse_transmission",texturePath:["diffuseTransmissionTexture"]})}},diffuseTransmissionColorFactor:{type:"Color3",get:(a,e,t)=>J(a,e,t).subSurface.translucencyColor,getTarget:J,set:pe((a,e)=>a&&e.subSurface.translucencyColor?.copyFrom(a))},diffuseTransmissionColorTexture:{extensions:{KHR_texture_transform:Ve("subSurface","translucencyColorTexture",{extensionKey:"KHR_materials_diffuse_transmission",texturePath:["diffuseTransmissionColorTexture"]})}}},KHR_materials_volume:{attenuationColor:{type:"Color3",get:(a,e,t)=>J(a,e,t).subSurface.tintColor,getTarget:J,set:pe((a,e)=>e.subSurface.tintColor.copyFrom(a))},attenuationDistance:{type:"number",get:(a,e,t)=>J(a,e,t).subSurface.tintColorAtDistance,getTarget:J,set:pe((a,e)=>e.subSurface.tintColorAtDistance=a)},thicknessFactor:{type:"number",get:(a,e,t)=>J(a,e,t).subSurface.maximumThickness,getTarget:J,set:pe((a,e)=>e.subSurface.maximumThickness=a)},thicknessTexture:{extensions:{KHR_texture_transform:Ve("subSurface","thicknessTexture",{extensionKey:"KHR_materials_volume",texturePath:["thicknessTexture"]})}}}}}},Md={KHR_lights_punctual:{lights:{length:We(a=>a.length,a=>a.map(e=>e._babylonLight)),__array__:{__target__:!0,color:{type:"Color3",get:a=>a._babylonLight?.diffuse,set:(a,e)=>e._babylonLight?.diffuse.copyFrom(a),getTarget:a=>a._babylonLight,getPropertyName:[a=>"diffuse"]},intensity:{type:"number",get:a=>a._babylonLight?.intensity,set:(a,e)=>e._babylonLight?e._babylonLight.intensity=a:void 0,getTarget:a=>a._babylonLight,getPropertyName:[a=>"intensity"]},range:{type:"number",get:a=>a._babylonLight?.range,set:(a,e)=>e._babylonLight?e._babylonLight.range=a:void 0,getTarget:a=>a._babylonLight,getPropertyName:[a=>"range"]},spot:{innerConeAngle:{type:"number",get:a=>a._babylonLight?.innerAngle/2,set:(a,e)=>e._babylonLight?e._babylonLight.innerAngle=a*2:void 0,getTarget:a=>a._babylonLight,getPropertyName:[()=>"innerAngle"]},outerConeAngle:{type:"number",get:a=>a._babylonLight?.angle/2,set:(a,e)=>e._babylonLight?e._babylonLight.angle=a*2:void 0,getTarget:a=>a._babylonLight,getPropertyName:[()=>"angle"]}}}}},EXT_lights_area:{lights:{length:We(a=>a.length,a=>a.map(e=>e._babylonLight)),__array__:{__target__:!0,color:{type:"Color3",get:a=>a._babylonLight?.diffuse,set:(a,e)=>e._babylonLight?.diffuse.copyFrom(a),getTarget:a=>a._babylonLight,getPropertyName:[a=>"diffuse"]},intensity:{type:"number",get:a=>a._babylonLight?.intensity,set:(a,e)=>e._babylonLight?e._babylonLight.intensity=a:void 0,getTarget:a=>a._babylonLight,getPropertyName:[a=>"intensity"]},size:{type:"number",get:a=>zt(a)?.size,set:(a,e)=>{const t=zt(e);t&&(t.size=a)},getTarget:zt,getPropertyName:[()=>"size"]},rect:{aspect:{type:"number",get:a=>zt(a)?.aspect,set:(a,e)=>{const t=zt(e);t&&(t.aspect=a)},getTarget:zt,getPropertyName:[()=>"aspect"]}}}}},EXT_lights_ies:{lights:{length:We(a=>a.length,a=>a.map(e=>e._babylonLight))}},EXT_lights_image_based:{lights:{length:We(a=>a.length,a=>a.map(e=>e._babylonTexture)),__array__:{__target__:!0,intensity:{type:"number",get:a=>a._babylonTexture?.level,set:(a,e)=>{e._babylonTexture&&(e._babylonTexture.level=a)},getTarget:a=>a._babylonTexture},rotation:{type:"Quaternion",get:a=>a._babylonTexture&&he.FromRotationMatrix(a._babylonTexture?.getReflectionTextureMatrix()),set:(a,e)=>{e._babylonTexture&&(e._babylonTexture.getScene()?.useRightHandedSystem||(a=he.Inverse(a)),$.FromQuaternionToRef(a,e._babylonTexture.getReflectionTextureMatrix()))},getTarget:a=>a._babylonTexture}}}}};function ns(a,e,t,i){return ki(J(a,void 0,e),t,i)}function ki(a,e,t){return t?a[e][t]:a[e]}function J(a,e,t){let i=a._data?.[t?.fillMode??I.MATERIAL_TriangleFillMode]?.babylonMaterial;if(!i&&t?.fillMode===void 0)for(const s in a._data){i=a._data[Number(s)].babylonMaterial;break}return i}function pe(a){return(e,t,i,s)=>{if(s?.fillMode!==void 0){a(e,J(t,i,s),t);return}let n=!1;for(const l in t._data)n=!0,a(e,t._data[Number(l)].babylonMaterial,t);n||a(e,J(t,i,s),t)}}function bd(a){const e=a?._babylonTransformNode;if(!e)return;if(e.morphTargetManager)return e.morphTargetManager;const t=a._primitiveBabylonMeshes;if(t)for(const i of t){if(i?.morphTargetManager)return i.morphTargetManager;if(i?.sourceMesh?.morphTargetManager)return i.sourceMesh.morphTargetManager}}function Yt(a){const e=a?._babylonTransformNode;if(!e)return;const t=bd(a);if(t&&a._primitiveBabylonMeshes&&a._primitiveBabylonMeshes.length>0)return{mtm:t,meshes:a._primitiveBabylonMeshes};const i=e.getDescendants(!1);for(const s of i){const n=s,l=n.morphTargetManager??n.sourceMesh?.morphTargetManager;if(!l)continue;const r=[],o=n.parent;if(o)for(const c of o.getChildMeshes(!0))(c.morphTargetManager??c.sourceMesh?.morphTargetManager)===l&&r.push(c);return r.length===0&&r.push(n),{mtm:l,meshes:r}}}function dc(a){return Number.isFinite(a)?parseFloat(a.toPrecision(7)):a}function Kt(a,e,t){if(!a)return;let i=a.extensions;if(!i){if(!t)return;i={},a.extensions=i}let s=i[e.extensionKey];if(!s){if(!t)return;s={},i[e.extensionKey]=s}for(const l of e.texturePath){let r=s[l];if(!r){if(!t)return;r={},s[l]=r}s=r}if(!s.extensions){if(!t)return;s.extensions={}}let n=s.extensions.KHR_texture_transform;if(!n){if(!t)return;n={},s.extensions.KHR_texture_transform=n}return n}function Ve(a,e,t){return{offset:{componentsCount:2,type:"Vector2",get:(i,s,n)=>{const l=ns(i,n,a,e);if(l)return new Ye(l.uOffset,l.vOffset);if(t){const o=Kt(i,t,!1)?.offset;return new Ye(o?.[0]??0,o?.[1]??0)}return new Ye(0,0)},getTarget:J,set:pe((i,s,n)=>{const l=ki(s,a,e);if(l&&(l.uOffset=i.x,l.vOffset=i.y),t){const r=Kt(n,t,!0);r&&(r.offset=[i.x,i.y])}}),getPropertyName:[()=>`${a}${e?"."+e:""}.uOffset`,()=>`${a}${e?"."+e:""}.vOffset`]},rotation:{type:"number",get:(i,s,n)=>{const l=ns(i,n,a,e);return l?-l.wAng:t?Kt(i,t,!1)?.rotation??0:0},getTarget:J,set:pe((i,s,n)=>{const l=ki(s,a,e);if(l&&(l.wAng=-i),t){const r=Kt(n,t,!0);r&&(r.rotation=i)}}),getPropertyName:[()=>`${a}${e?"."+e:""}.wAng`]},scale:{componentsCount:2,type:"Vector2",get:(i,s,n)=>{const l=ns(i,n,a,e);if(l)return new Ye(l.uScale,l.vScale);if(t){const o=Kt(i,t,!1)?.scale;return new Ye(o?.[0]??1,o?.[1]??1)}return new Ye(1,1)},getTarget:J,set:pe((i,s,n)=>{const l=ki(s,a,e);if(l&&(l.uScale=i.x,l.vScale=i.y),t){const r=Kt(n,t,!0);r&&(r.scale=[i.x,i.y])}}),getPropertyName:[()=>`${a}${e?"."+e:""}.uScale`,()=>`${a}${e?"."+e:""}.vScale`]}}}const Dd={length:We(a=>a.length,a=>a),__array__:{__target__:!0,nodes:{length:We(a=>a?.length??0,a=>a??[]),__array__:{__target__:!0,type:"string",get:a=>typeof a=="number"?`/nodes/${a}`:"",getTarget:()=>({__nodeIndex:!0}),isReadOnly:!0}}}},Nd={length:We(a=>a.length,a=>a.map(e=>e._data?.babylonSkeleton)),__array__:{__target__:!0,joints:{length:We(a=>a?.length??0,a=>a??[]),__array__:{__target__:!0,type:"string",get:a=>typeof a=="number"?`/nodes/${a}`:"",getTarget:()=>({__nodeIndex:!0}),isReadOnly:!0}},skeleton:{type:"string",get:a=>{const e=a.skeleton;return typeof e=="number"?`/nodes/${e}`:""},getTarget:a=>a,isReadOnly:!0}}},_c={scene:{__target__:!0,type:"number",get:a=>a??0,getTarget:()=>({__gltfRoot:!0}),isReadOnly:!0,getPropertyName:[()=>"scene"]},cameras:Cd,nodes:Sd,materials:xd,extensions:Md,animations:vd,meshes:Rd,scenes:Dd,skins:Nd};function rs(a){const e=a.split("/").map(i=>i.replace(/{}/g,"__array__"));let t=_c;for(const i of e)i&&(t=t[i]);if(t&&t.type&&t.get)return t}function as(a,e){const t=a.split("/").map(s=>s.replace(/{}/g,"__array__"));let i=_c;for(const s of t)s&&(i=i[s]);i&&i.type&&i.get&&(i.interpolation=e)}function mc(...a){const e=t=>!!t&&typeof t=="object";return a.reduce((t,i)=>{const s=Object.keys(i);for(const n of s){const l=t[n],r=i[n];Array.isArray(l)&&Array.isArray(r)?t[n]=l.concat(r):e(l)&&e(r)?t[n]=mc(l,r):t[n]=r}return t},{})}class gc{constructor(e){this._factory=e}get value(){return this._factory&&(this._value=this._factory(),this._factory=void 0),this._value}}const yd=new gc(()=>Promise.resolve().then(function(){return zd})),Od=new gc(()=>Promise.resolve().then(function(){return Kd}));class re{static Get(e,t,i){if(!t||i==null||!t[i])throw new Error(`${e}: Failed to find index (${i})`);return t[i]}static TryGet(e,t){return!e||t==null||!e[t]?null:e[t]}static Assign(e){if(e)for(let t=0;t<e.length;t++)e[t].index=t}}function Ld(a){if(a.min&&a.max){const e=a.min,t=a.max,i=te.Vector3[0].copyFromFloats(e[0],e[1],e[2]),s=te.Vector3[1].copyFromFloats(t[0],t[1],t[2]);if(a.normalized&&a.componentType!==5126){let n=1;switch(a.componentType){case 5120:n=127;break;case 5121:n=255;break;case 5122:n=32767;break;case 5123:n=65535;break}const l=1/n;i.scaleInPlace(l),s.scaleInPlace(l)}return new Ft(i,s)}return null}class Me{isMatchingMaterialType(e){if(!e)return!1;const t=Array.from(this._pbrMaterialImpls.values());for(const i of t)if(e instanceof i.materialClass)return!0;return!1}static RegisterExtension(e,t){Td(e,!1,t)}static UnregisterExtension(e){return uc(e)}get gltf(){if(!this._gltf)throw new Error("glTF JSON is not available");return this._gltf}get bin(){return this._bin}get parent(){return this._parent}get babylonScene(){if(!this._babylonScene)throw new Error("Scene is not available");return this._babylonScene}get rootBabylonMesh(){return this._rootBabylonMesh}get rootUrl(){return this._rootUrl}constructor(e){this._completePromises=new Array,this._assetContainer=null,this._babylonLights=[],this._disableInstancedMesh=0,this._allMaterialsDirtyRequired=!1,this._skipStartAnimationStep=!1,this._extensions=new Array,this._disposed=!1,this._rootUrl=null,this._fileName=null,this._uniqueRootUrl=null,this._bin=null,this._rootBabylonMesh=null,this._defaultBabylonMaterialData={},this._postSceneLoadActions=new Array,this._materialAdapterCache=new WeakMap,this._materialAdapters=new Set,this._pbrMaterialImpls=new Map,this._parent=e}_isTextureUsedByMaterials(e){for(const t of this._materialAdapters)if(t.material.hasTexture(e))return!0;return!1}_getOrCreateMaterialAdapter(e){let t=this._materialAdapterCache.get(e);if(!t){const i=Array.from(this._pbrMaterialImpls.values());for(const n of i)if(e instanceof n.materialClass){t=new n.adapterClass(e);break}if(!t)throw new Error("Appropriate material adapter class not found");const s=t;this._materialAdapterCache.set(e,s),this._materialAdapters.add(s)}return t}dispose(){this._disposed||(this._disposed=!0,this._completePromises.length=0,this._extensions.forEach(e=>e.dispose&&e.dispose()),this._extensions.length=0,this._materialAdapters.clear(),this._gltf=null,this._bin=null,this._babylonScene=null,this._rootBabylonMesh=null,this._defaultBabylonMaterialData={},this._postSceneLoadActions.length=0,this._parent.dispose())}async importMeshAsync(e,t,i,s,n,l,r=""){return await Promise.resolve().then(async()=>{this._babylonScene=t,this._assetContainer=i,this._loadData(s);let o=null;if(e){const c={};if(this._gltf.nodes)for(const u of this._gltf.nodes)u.name&&(c[u.name]=u.index);o=(e instanceof Array?e:[e]).map(u=>{const d=c[u];if(d===void 0)throw new Error(`Failed to find node '${u}'`);return d})}return await this._loadAsync(n,r,o,()=>({meshes:this._getMeshes(),particleSystems:[],skeletons:this._getSkeletons(),animationGroups:this._getAnimationGroups(),lights:this._babylonLights,transformNodes:this._getTransformNodes(),geometries:this._getGeometries(),spriteManagers:[]}))})}async loadAsync(e,t,i,s,n=""){return this._babylonScene=e,this._loadData(t),await this._loadAsync(i,n,null,()=>{})}async _loadAsync(e,t,i,s){return await Promise.resolve().then(async()=>{if(this._rootUrl=e,this._uniqueRootUrl=!e.startsWith("file:")&&t?e:`${e}${ju()}/`,this._fileName=t,this._allMaterialsDirtyRequired=!1,await this._loadExtensionsAsync(),!this.parent.skipMaterials){let f=!1;this.parent.useOpenPBR?this._gltf.materials?.length&&this._gltf.materials.some(d=>!d.extensions?.KHR_materials_openpbr)&&(f=!0):f=!0;const u=[];f&&!this._pbrMaterialImpls.has("pbr")&&u.push(Promise.all([Promise.resolve().then(function(){return O_}),Promise.resolve().then(function(){return F_})]).then(([{PBRMaterial:d,RegisterPbrMaterial:_},{PBRMaterialLoadingAdapter:g}])=>{_(),this._pbrMaterialImpls.set("pbr",{materialClass:d,adapterClass:g})})),await Promise.all(u)}const n=`${$e[$e.LOADING]} => ${$e[$e.READY]}`,l=`${$e[$e.LOADING]} => ${$e[$e.COMPLETE]}`;this._parent._startPerformanceCounter(n),this._parent._startPerformanceCounter(l),this._parent._setState($e.LOADING),this._extensionsOnLoading();const r=new Array,o=this._babylonScene.blockMaterialDirtyMechanism;if(this._babylonScene.blockMaterialDirtyMechanism=!0,!this.parent.loadOnlyMaterials){if(i)r.push(this.loadSceneAsync("/nodes",{nodes:i,index:-1}));else if(this._gltf.scene!=null||this._gltf.scenes&&this._gltf.scenes[0]){const f=re.Get("/scene",this._gltf.scenes,this._gltf.scene||0);r.push(this.loadSceneAsync(`/scenes/${f.index}`,f))}}if(!this.parent.skipMaterials&&this.parent.loadAllMaterials&&this._gltf.materials)for(let f=0;f<this._gltf.materials.length;++f){const u=this._gltf.materials[f],d="/materials/"+f,_=de.TriangleFillMode;r.push(this._loadMaterialAsync(d,u,null,_,()=>{}))}return this._allMaterialsDirtyRequired?this._babylonScene.blockMaterialDirtyMechanism=o:this._babylonScene._forceBlockMaterialDirtyMechanism(o),this._parent.compileMaterials&&r.push(this._compileMaterialsAsync()),this._parent.compileShadowGenerators&&r.push(this._compileShadowGeneratorsAsync()),await Promise.all(r).then(async()=>{this._rootBabylonMesh&&this._rootBabylonMesh!==this._parent.customRootNode&&this._rootBabylonMesh.setEnabled(!0);for(const f of this._babylonScene.materials){const u=f;u.maxSimultaneousLights!==void 0&&(u.maxSimultaneousLights=Math.max(u.maxSimultaneousLights,this._babylonScene.lights.length))}for(const f of Array.from(this._materialAdapters))this._completePromises.push(f.finalizeAsync(this));return await this._extensionsOnReadyAsync(),this._parent._setState($e.READY),this._skipStartAnimationStep||this._startAnimations(),s()}).then(f=>(this._parent._endPerformanceCounter(n),je.SetImmediate(()=>{this._disposed||Promise.all(this._completePromises).then(()=>{this._parent._endPerformanceCounter(l),this._parent._setState($e.COMPLETE),this._parent.onCompleteObservable.notifyObservers(void 0),this._parent.onCompleteObservable.clear(),this.dispose()},u=>{this._parent.onErrorObservable.notifyObservers(u),this._parent.onErrorObservable.clear(),this.dispose()})}),f))}).catch(n=>{throw this._disposed||(this._parent.onErrorObservable.notifyObservers(n),this._parent.onErrorObservable.clear(),this.dispose()),n})}_loadData(e){if(this._gltf=e.json,this._setupData(),e.bin){const t=this._gltf.buffers;if(t&&t[0]&&!t[0].uri){const i=t[0];(i.byteLength<e.bin.byteLength-3||i.byteLength>e.bin.byteLength)&&se.Warn(`Binary buffer length (${i.byteLength}) from JSON does not match chunk length (${e.bin.byteLength})`),this._bin=e.bin}else se.Warn("Unexpected BIN chunk")}}_setupData(){if(re.Assign(this._gltf.accessors),re.Assign(this._gltf.animations),re.Assign(this._gltf.buffers),re.Assign(this._gltf.bufferViews),re.Assign(this._gltf.cameras),re.Assign(this._gltf.images),re.Assign(this._gltf.materials),re.Assign(this._gltf.meshes),re.Assign(this._gltf.nodes),re.Assign(this._gltf.samplers),re.Assign(this._gltf.scenes),re.Assign(this._gltf.skins),re.Assign(this._gltf.textures),this._gltf.nodes){const e={};for(const i of this._gltf.nodes)if(i.children)for(const s of i.children)e[s]=i.index;const t=this._createRootNode();for(const i of this._gltf.nodes){const s=e[i.index];i.parent=s===void 0?t:this._gltf.nodes[s]}}}async _loadExtensionsAsync(){const e=[];if(Ed.forEach((t,i)=>{this.parent.extensionOptions[i]?.enabled===!1?t.isGLTFExtension&&this.isExtensionUsed(i)&&se.Warn(`Extension ${i} is used but has been explicitly disabled.`):(!t.isGLTFExtension||this.isExtensionUsed(i))&&e.push((async()=>{const s=await t.factory(this);return s.name!==i&&se.Warn(`The name of the glTF loader extension instance does not match the registered name: ${s.name} !== ${i}`),this._parent.onExtensionLoadedObservable.notifyObservers(s),s})())}),this._extensions.push(...await Promise.all(e)),this._extensions.sort((t,i)=>(t.order||Number.MAX_VALUE)-(i.order||Number.MAX_VALUE)),this._parent.onExtensionLoadedObservable.clear(),this._gltf.extensionsRequired){for(const t of this._gltf.extensionsRequired)if(!this._extensions.some(s=>s.name===t&&s.enabled))throw this.parent.extensionOptions[t]?.enabled===!1?new Error(`Required extension ${t} is disabled`):new Error(`Required extension ${t} is not available`)}}_createRootNode(){if(this._parent.customRootNode!==void 0)return this._rootBabylonMesh=this._parent.customRootNode,{_babylonTransformNode:this._rootBabylonMesh===null?void 0:this._rootBabylonMesh,index:-1};const e=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new K("__root__",this._babylonScene));this._rootBabylonMesh=e,this._rootBabylonMesh._parentContainer=this._assetContainer,this._rootBabylonMesh.setEnabled(!1);const t={_babylonTransformNode:this._rootBabylonMesh,index:-1};switch(this._parent.coordinateSystemMode){case Vi.AUTO:{this._babylonScene.useRightHandedSystem||(t.rotation=[0,1,0,0],t.scale=[1,1,-1],Me._LoadTransform(t,this._rootBabylonMesh));break}case Vi.FORCE_RIGHT_HANDED:{this._babylonScene.useRightHandedSystem=!0;break}default:throw new Error(`Invalid coordinate system mode (${this._parent.coordinateSystemMode})`)}return this._parent.onMeshLoadedObservable.notifyObservers(e),t}loadSceneAsync(e,t){const i=this._extensionsLoadSceneAsync(e,t);if(i)return i;const s=new Array;if(this.logOpen(`${e} ${t.name||""}`),t.nodes)for(const n of t.nodes){const l=re.Get(`${e}/nodes/${n}`,this._gltf.nodes,n);s.push(this.loadNodeAsync(`/nodes/${l.index}`,l,r=>{r.parent=this._rootBabylonMesh}))}for(const n of this._postSceneLoadActions)n();return s.push(this._loadAnimationsAsync()),this.logClose(),Promise.all(s).then(()=>{})}_forEachPrimitive(e,t){if(e._primitiveBabylonMeshes)for(const i of e._primitiveBabylonMeshes)t(i)}_getGeometries(){const e=[],t=this._gltf.nodes;if(t)for(const i of t)this._forEachPrimitive(i,s=>{const n=s.geometry;n&&e.indexOf(n)===-1&&e.push(n)});return e}_getMeshes(){const e=[];this._rootBabylonMesh instanceof le&&e.push(this._rootBabylonMesh);const t=this._gltf.nodes;if(t)for(const i of t)this._forEachPrimitive(i,s=>{e.push(s)});return e}_getTransformNodes(){const e=[],t=this._gltf.nodes;if(t)for(const i of t)i._babylonTransformNode&&i._babylonTransformNode.getClassName()==="TransformNode"&&e.push(i._babylonTransformNode),i._babylonTransformNodeForSkin&&e.push(i._babylonTransformNodeForSkin);return e}_getSkeletons(){const e=[],t=this._gltf.skins;if(t)for(const i of t)i._data&&e.push(i._data.babylonSkeleton);return e}_getAnimationGroups(){const e=[],t=this._gltf.animations;if(t)for(const i of t)i._babylonAnimationGroup&&e.push(i._babylonAnimationGroup);return e}_startAnimations(){switch(this._parent.animationStartMode){case Xt.NONE:break;case Xt.FIRST:{const e=this._getAnimationGroups();e.length!==0&&e[0].start(!0);break}case Xt.ALL:{const e=this._getAnimationGroups();for(const t of e)t.start(!0);break}default:{se.Error(`Invalid animation start mode (${this._parent.animationStartMode})`);return}}}loadNodeAsync(e,t,i=()=>{}){const s=this._extensionsLoadNodeAsync(e,t,i);if(s)return s;if(t._babylonTransformNode)throw new Error(`${e}: Invalid recursive node hierarchy`);const n=new Array;this.logOpen(`${e} ${t.name||""}`);const l=c=>{if(Me.AddPointerMetadata(c,e),Me._LoadTransform(t,c),t.camera!=null){const f=re.Get(`${e}/camera`,this._gltf.cameras,t.camera);n.push(this.loadCameraAsync(`/cameras/${f.index}`,f,u=>{u.parent=c,this._babylonScene.useRightHandedSystem||(c.scaling.x=-1)}))}if(t.children)for(const f of t.children){const u=re.Get(`${e}/children/${f}`,this._gltf.nodes,f);n.push(this.loadNodeAsync(`/nodes/${u.index}`,u,d=>{d.parent=c}))}i(c)},r=t.mesh!=null,o=this._parent.loadSkins&&t.skin!=null;if(!r||o){const c=t.name||`node${t.index}`,f=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new Je(c,this._babylonScene));f._parentContainer=this._assetContainer,t.mesh==null?t._babylonTransformNode=f:t._babylonTransformNodeForSkin=f,l(f)}if(r)if(o){const c=re.Get(`${e}/mesh`,this._gltf.meshes,t.mesh);n.push(this._loadMeshAsync(`/meshes/${c.index}`,t,c,f=>{const u=t._babylonTransformNodeForSkin;f.metadata=mc(u.metadata,f.metadata||{});const d=re.Get(`${e}/skin`,this._gltf.skins,t.skin);n.push(this._loadSkinAsync(`/skins/${d.index}`,t,d,_=>{this._forEachPrimitive(t,g=>{g.skeleton=_}),this._postSceneLoadActions.push(()=>{if(d.skeleton!=null){const g=re.Get(`/skins/${d.index}/skeleton`,this._gltf.nodes,d.skeleton).parent;t.index===g.index?f.parent=u.parent:f.parent=g._babylonTransformNode}else f.parent=this._rootBabylonMesh;this._parent.onSkinLoadedObservable.notifyObservers({node:u,skinnedNode:f})})}))}))}else{const c=re.Get(`${e}/mesh`,this._gltf.meshes,t.mesh);n.push(this._loadMeshAsync(`/meshes/${c.index}`,t,c,l))}return this.logClose(),Promise.all(n).then(()=>(this._forEachPrimitive(t,c=>{const f=c;!f.isAnInstance&&f.geometry&&f.geometry.useBoundingInfoFromGeometry?c._updateBoundingInfo():c.refreshBoundingInfo(!0,!0)}),t._babylonTransformNode))}_loadMeshAsync(e,t,i,s){const n=i.primitives;if(!n||!n.length)throw new Error(`${e}: Primitives are missing`);n[0].index==null&&re.Assign(n);const l=new Array;this.logOpen(`${e} ${i.name||""}`);const r=t.name||`node${t.index}`;if(n.length===1){const o=i.primitives[0];l.push(this._loadMeshPrimitiveAsync(`${e}/primitives/${o.index}`,r,t,i,o,c=>{t._babylonTransformNode=c,t._primitiveBabylonMeshes=[c]}))}else{t._babylonTransformNode=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new Je(r,this._babylonScene)),t._babylonTransformNode._parentContainer=this._assetContainer,t._primitiveBabylonMeshes=[];for(const o of n)l.push(this._loadMeshPrimitiveAsync(`${e}/primitives/${o.index}`,`${r}_primitive${o.index}`,t,i,o,c=>{c.parent=t._babylonTransformNode,t._primitiveBabylonMeshes.push(c)}))}return s(t._babylonTransformNode),this.logClose(),Promise.all(l).then(()=>t._babylonTransformNode)}_loadMeshPrimitiveAsync(e,t,i,s,n,l){const r=this._extensionsLoadMeshPrimitiveAsync(e,t,i,s,n,l);if(r)return r;this.logOpen(`${e}`);const o=this._disableInstancedMesh===0&&this._parent.createInstances&&i.skin==null&&!s.primitives[0].targets;let c,f;if(o&&n._instanceData)c=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>n._instanceData.babylonSourceMesh.createInstance(t)),c._parentContainer=this._assetContainer,f=n._instanceData.promise;else{const u=new Array,d=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new K(t,this._babylonScene));if(d._parentContainer=this._assetContainer,d.sideOrientation=this._babylonScene.useRightHandedSystem?de.CounterClockWiseSideOrientation:de.ClockWiseSideOrientation,this._createMorphTargets(e,i,s,n,d),u.push(this._loadVertexDataAsync(e,n,d).then(async _=>await this._loadMorphTargetsAsync(e,n,d,_).then(()=>{this._disposed||this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>{_.applyToMesh(d),_._parentContainer=this._assetContainer})}))),!this.parent.skipMaterials){const _=Me._GetDrawMode(e,n.mode);if(n.material==null){let g=this._defaultBabylonMaterialData[_];g||(g=this._createDefaultMaterial("__GLTFLoader._default",_,this._getDefaultImpl()),this._parent.onMaterialLoadedObservable.notifyObservers(g),this._defaultBabylonMaterialData[_]=g),d.material=g}else{const g=re.Get(`${e}/material`,this._gltf.materials,n.material);u.push(this._loadMaterialAsync(`/materials/${g.index}`,g,d,_,E=>{d.material=E}))}}f=Promise.all(u),o&&(n._instanceData={babylonSourceMesh:d,promise:f}),c=d}return Me.AddPointerMetadata(c,e),this._parent.onMeshLoadedObservable.notifyObservers(c),l(c),this.logClose(),f.then(()=>c)}_loadVertexDataAsync(e,t,i){const s=this._extensionsLoadVertexDataAsync(e,t,i);if(s)return s;const n=t.attributes;if(!n)throw new Error(`${e}: Attributes are missing`);const l=new Array,r=new ze(i.name,this._babylonScene);if(t.indices==null)i.isUnIndexed=!0;else{const c=re.Get(`${e}/indices`,this._gltf.accessors,t.indices);l.push(this._loadIndicesAccessorAsync(`/accessors/${c.index}`,c).then(f=>{r.setIndices(f)}))}const o=(c,f,u)=>{if(n[c]==null)return;i._delayInfo=i._delayInfo||[],i._delayInfo.indexOf(f)===-1&&i._delayInfo.push(f);const d=re.Get(`${e}/attributes/${c}`,this._gltf.accessors,n[c]);l.push(this._loadVertexAccessorAsync(`/accessors/${d.index}`,d,f).then(_=>{if(_.getKind()===A.PositionKind&&!this.parent.alwaysComputeBoundingBox&&!i.skeleton){const g=Ld(d);g&&(r._boundingInfo=g,r.useBoundingInfoFromGeometry=!0)}r.setVerticesBuffer(_,d.count)})),f==A.MatricesIndicesExtraKind&&(i.numBoneInfluencers=8),u&&u(d)};return o("POSITION",A.PositionKind),o("NORMAL",A.NormalKind),o("TANGENT",A.TangentKind),o("TEXCOORD_0",A.UVKind),o("TEXCOORD_1",A.UV2Kind),o("TEXCOORD_2",A.UV3Kind),o("TEXCOORD_3",A.UV4Kind),o("TEXCOORD_4",A.UV5Kind),o("TEXCOORD_5",A.UV6Kind),o("JOINTS_0",A.MatricesIndicesKind),o("WEIGHTS_0",A.MatricesWeightsKind),o("JOINTS_1",A.MatricesIndicesExtraKind),o("WEIGHTS_1",A.MatricesWeightsExtraKind),o("COLOR_0",A.ColorKind,c=>{c.type==="VEC4"&&(i.hasVertexAlpha=!0)}),Promise.all(l).then(()=>r)}_createMorphTargets(e,t,i,s,n){if(!s.targets||!this._parent.loadMorphTargets)return;if(t._numMorphTargets==null)t._numMorphTargets=s.targets.length;else if(s.targets.length!==t._numMorphTargets)throw new Error(`${e}: Primitives do not have the same number of targets`);const l=i.extras?i.extras.targetNames:null;n.morphTargetManager=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new dt(this._babylonScene)),n.morphTargetManager._parentContainer=this._assetContainer,n.morphTargetManager.areUpdatesFrozen=!0;for(let r=0;r<s.targets.length;r++){const o=t.weights?t.weights[r]:i.weights?i.weights[r]:0,c=l?l[r]:`morphTarget${r}`;n.morphTargetManager.addTarget(new rc(c,o,n.getScene()))}}_loadMorphTargetsAsync(e,t,i,s){if(!t.targets||!this._parent.loadMorphTargets)return Promise.resolve();const n=new Array,l=new Set(["POSITION"]);for(const o of t.targets)for(const c of Object.keys(o))l.add(c);const r=i.morphTargetManager;for(let o=0;o<r.numTargets;o++){const c=r.getTarget(o);n.push(this._loadMorphTargetVertexDataAsync(`${e}/targets/${o}`,s,t.targets[o],l,c))}return Promise.all(n).then(()=>{r.areUpdatesFrozen=!1,this._parent.useMaxMorphTargetInfluencers&&(r.isUsingTextureForTargets||r.numTargets<=dt.MaxActiveMorphTargetsInVertexAttributeMode)&&(r.optimizeInfluencers=!1,r.numMaxInfluencers=r.numTargets)})}async _loadMorphTargetVertexDataAsync(e,t,i,s,n){const l=new Array,r=(o,c,f)=>{if(!s.has(o))return;const u=t.getVertexBuffer(c);if(!u)return;if(i[o]==null){const _=o==="TANGENT"?3:u.getSize();f(u,new Float32Array(t.getTotalVertices()*_));return}const d=re.Get(`${e}/${o}`,this._gltf.accessors,i[o]);l.push(this._loadFloatAccessorAsync(`/accessors/${d.index}`,d).then(_=>{f(u,_)}))};return r("POSITION",A.PositionKind,(o,c)=>{const f=new Float32Array(c.length);o.forEach(c.length,(u,d)=>{f[d]=c[d]+u}),n.setPositions(f)}),r("NORMAL",A.NormalKind,(o,c)=>{const f=new Float32Array(c.length);o.forEach(f.length,(u,d)=>{f[d]=c[d]+u}),n.setNormals(f)}),r("TANGENT",A.TangentKind,(o,c)=>{const f=new Float32Array(c.length/3*4);let u=0;o.forEach(c.length/3*4,(d,_)=>{(_+1)%4!==0&&(f[u]=c[u]+d,u++)}),n.setTangents(f)}),r("TEXCOORD_0",A.UVKind,(o,c)=>{const f=new Float32Array(c.length);o.forEach(c.length,(u,d)=>{f[d]=c[d]+u}),n.setUVs(f)}),r("TEXCOORD_1",A.UV2Kind,(o,c)=>{const f=new Float32Array(c.length);o.forEach(c.length,(u,d)=>{f[d]=c[d]+u}),n.setUV2s(f)}),r("COLOR_0",A.ColorKind,(o,c)=>{let f=null;const u=o.getSize();if(u===3){f=new Float32Array(c.length/3*4),o.forEach(c.length,(d,_)=>{const g=Math.floor(_/3),E=_%3;f[4*g+E]=c[3*g+E]+d});for(let d=0;d<c.length/3;++d)f[4*d+3]=1}else if(u===4)f=new Float32Array(c.length),o.forEach(c.length,(d,_)=>{f[_]=c[_]+d});else throw new Error(`${e}: Invalid number of components (${u}) for COLOR_0 attribute`);n.setColors(f)}),await Promise.all(l).then(()=>{})}static _LoadTransform(e,t){if(e.skin!=null)return;let i=G.Zero(),s=he.Identity(),n=G.One();e.matrix?$.FromArray(e.matrix).decompose(n,s,i):(e.translation&&(i=G.FromArray(e.translation)),e.rotation&&(s=he.FromArray(e.rotation)),e.scale&&(n=G.FromArray(e.scale))),t.position=i,t.rotationQuaternion=s,t.scaling=n}_loadSkinAsync(e,t,i,s){if(!this._parent.loadSkins)return Promise.resolve();const n=this._extensionsLoadSkinAsync(e,t,i);if(n)return n;if(i._data)return s(i._data.babylonSkeleton),i._data.promise;const l=`skeleton${i.index}`,r=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new fs(i.name||l,l,this._babylonScene));r._parentContainer=this._assetContainer,this._loadBones(e,i,r);const o=this._loadSkinInverseBindMatricesDataAsync(e,i).then(c=>{this._updateBoneMatrices(r,c)});return i._data={babylonSkeleton:r,promise:o},s(r),o}_loadBones(e,t,i){if(t.skeleton==null||this._parent.alwaysComputeSkeletonRootNode){const n=this._findSkeletonRootNode(`${e}/joints`,t.joints);if(n)if(t.skeleton===void 0)t.skeleton=n.index;else{const l=(o,c)=>{for(;c.parent;c=c.parent)if(c.parent===o)return!0;return!1},r=re.Get(`${e}/skeleton`,this._gltf.nodes,t.skeleton);r!==n&&!l(r,n)&&(se.Warn(`${e}/skeleton: Overriding with nearest common ancestor as skeleton node is not a common root`),t.skeleton=n.index)}else se.Warn(`${e}: Failed to find common root`)}const s={};for(const n of t.joints){const l=re.Get(`${e}/joints/${n}`,this._gltf.nodes,n);this._loadBone(l,t,i,s)}}_findSkeletonRootNode(e,t){if(t.length===0)return null;const i={};for(const n of t){const l=[];let r=re.Get(`${e}/${n}`,this._gltf.nodes,n);for(;r.index!==-1;)l.unshift(r),r=r.parent;i[n]=l}let s=null;for(let n=0;;++n){let l=i[t[0]];if(n>=l.length)return s;const r=l[n];for(let o=1;o<t.length;++o)if(l=i[t[o]],n>=l.length||r!==l[n])return s;s=r}}_loadBone(e,t,i,s){e._isJoint=!0;let n=s[e.index];if(n)return n;let l=null;e.index!==t.skeleton&&(e.parent&&e.parent.index!==-1?l=this._loadBone(e.parent,t,i,s):t.skeleton!==void 0&&se.Warn(`/skins/${t.index}/skeleton: Skeleton node is not a common root`));const r=t.joints.indexOf(e.index);return n=new me(e.name||`joint${e.index}`,i,l,this._getNodeMatrix(e),null,null,r),s[e.index]=n,this._postSceneLoadActions.push(()=>{n.linkTransformNode(e._babylonTransformNode)}),n}_loadSkinInverseBindMatricesDataAsync(e,t){if(t.inverseBindMatrices==null)return Promise.resolve(null);const i=re.Get(`${e}/inverseBindMatrices`,this._gltf.accessors,t.inverseBindMatrices);return this._loadFloatAccessorAsync(`/accessors/${i.index}`,i)}_updateBoneMatrices(e,t){for(const i of e.bones){const s=$.Identity(),n=i._index;t&&n!==-1&&($.FromArrayToRef(t,n*16,s),s.invertToRef(s));const l=i.getParent();l&&s.multiplyToRef(l.getAbsoluteInverseBindMatrix(),s),i.updateMatrix(s,!1,!1),i._updateAbsoluteBindMatrices(void 0,!1)}}_getNodeMatrix(e){return e.matrix?$.FromArray(e.matrix):$.Compose(e.scale?G.FromArray(e.scale):G.One(),e.rotation?he.FromArray(e.rotation):he.Identity(),e.translation?G.FromArray(e.translation):G.Zero())}loadCameraAsync(e,t,i=()=>{}){const s=this._extensionsLoadCameraAsync(e,t,i);if(s)return s;const n=new Array;this.logOpen(`${e} ${t.name||""}`);const l=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new Zu(t.name||`camera${t.index}`,G.Zero(),this._babylonScene,!1));switch(l._parentContainer=this._assetContainer,t._babylonCamera=l,l.setTarget(new G(0,0,-1)),t.type){case"perspective":{const r=t.perspective;if(!r)throw new Error(`${e}: Camera perspective properties are missing`);l.fov=r.yfov,l.minZ=r.znear,l.maxZ=r.zfar||0;break}case"orthographic":{if(!t.orthographic)throw new Error(`${e}: Camera orthographic properties are missing`);l.mode=Zi.ORTHOGRAPHIC_CAMERA,l.orthoLeft=-t.orthographic.xmag,l.orthoRight=t.orthographic.xmag,l.orthoBottom=-t.orthographic.ymag,l.orthoTop=t.orthographic.ymag,l.minZ=t.orthographic.znear,l.maxZ=t.orthographic.zfar;break}default:throw new Error(`${e}: Invalid camera type (${t.type})`)}return Me.AddPointerMetadata(l,e),this._parent.onCameraLoadedObservable.notifyObservers(l),i(l),this.logClose(),Promise.all(n).then(()=>l)}_loadAnimationsAsync(){this._parent._startPerformanceCounter("Load animations");const e=this._gltf.animations;if(!e)return Promise.resolve();const t=new Array;for(let i=0;i<e.length;i++){const s=e[i];t.push(this.loadAnimationAsync(`/animations/${s.index}`,s).then(n=>{n.targetedAnimations.length===0&&n.dispose()}))}return Promise.all(t).then(()=>{this._parent._endPerformanceCounter("Load animations")})}loadAnimationAsync(e,t){this._parent._startPerformanceCounter("Load animation");const i=this._extensionsLoadAnimationAsync(e,t);return i||yd.value.then(({AnimationGroup:s})=>{const n=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new s(t.name||`animation${t.index}`,this._babylonScene));n._parentContainer=this._assetContainer,t._babylonAnimationGroup=n;const l=new Array;re.Assign(t.channels),re.Assign(t.samplers);for(const r of t.channels)l.push(this._loadAnimationChannelAsync(`${e}/channels/${r.index}`,e,t,r,(o,c)=>{o.animations=o.animations||[],o.animations.push(c),n.addTargetedAnimation(c,o)}));return this._parent._endPerformanceCounter("Load animation"),Promise.all(l).then(()=>(n.normalize(0),n))})}_loadAnimationChannelAsync(e,t,i,s,n){const l=this._extensionsLoadAnimationChannelAsync(e,t,i,s,n);if(l)return l;if(s.target.node==null)return Promise.resolve();const r=re.Get(`${e}/target/node`,this._gltf.nodes,s.target.node),o=s.target.path,c=o==="weights";return c&&!r._numMorphTargets||!c&&!r._babylonTransformNode||!this._parent.loadNodeAnimations&&!c&&!r._isJoint?Promise.resolve():Od.value.then(({RegisterGLTFLoaderAnimation:f})=>{f();let u;switch(o){case"translation":{u=rs("/nodes/{}/translation")?.interpolation;break}case"rotation":{u=rs("/nodes/{}/rotation")?.interpolation;break}case"scale":{u=rs("/nodes/{}/scale")?.interpolation;break}case"weights":{u=rs("/nodes/{}/weights")?.interpolation;break}default:throw new Error(`${e}/target/path: Invalid value (${s.target.path})`)}if(!u)throw new Error(`${e}/target/path: Could not find interpolation properties for target path (${s.target.path})`);const d={object:r,info:u};return this._loadAnimationChannelFromTargetInfoAsync(e,t,i,s,d,n)})}_loadAnimationChannelFromTargetInfoAsync(e,t,i,s,n,l){const r=this.parent.targetFps,o=1/r,c=re.Get(`${e}/sampler`,i.samplers,s.sampler);return this._loadAnimationSamplerAsync(`${t}/samplers/${s.sampler}`,c).then(f=>{let u=0;const d=n.object,_=n.info;for(const g of _){const E=g.getStride(d),m=f.input,S=f.output,C=new Array(m.length);let p=0;switch(f.interpolation){case"STEP":{for(let M=0;M<m.length;M++){const R=g.getValue(d,S,p,1);p+=E,C[M]={frame:m[M]*r,value:R,interpolation:1}}break}case"CUBICSPLINE":{for(let M=0;M<m.length;M++){const R=g.getValue(d,S,p,o);p+=E;const b=g.getValue(d,S,p,1);p+=E;const D=g.getValue(d,S,p,o);p+=E,C[M]={frame:m[M]*r,inTangent:R,value:b,outTangent:D}}break}case"LINEAR":{for(let M=0;M<m.length;M++){const R=g.getValue(d,S,p,1);p+=E,C[M]={frame:m[M]*r,value:R}}break}}if(p>0){const M=`${i.name||`animation${i.index}`}_channel${s.index}_${u}`,R=g.buildAnimations(d,M,r,C);for(const b of R)u++,l(b.babylonAnimatable,b.babylonAnimation)}}})}_loadAnimationSamplerAsync(e,t){if(t._data)return t._data;const i=t.interpolation||"LINEAR";switch(i){case"STEP":case"LINEAR":case"CUBICSPLINE":break;default:throw new Error(`${e}/interpolation: Invalid value (${t.interpolation})`)}const s=re.Get(`${e}/input`,this._gltf.accessors,t.input),n=re.Get(`${e}/output`,this._gltf.accessors,t.output);return t._data=Promise.all([this._loadFloatAccessorAsync(`/accessors/${s.index}`,s),this._loadFloatAccessorAsync(`/accessors/${n.index}`,n)]).then(([l,r])=>({input:l,interpolation:i,output:r})),t._data}loadBufferAsync(e,t,i,s){const n=this._extensionsLoadBufferAsync(e,t,i,s);if(n)return n;if(!t._data)if(t.uri)t._data=this.loadUriAsync(`${e}/uri`,t,t.uri);else{if(!this._bin)throw new Error(`${e}: Uri is missing or the binary glTF is missing its binary chunk`);t._data=this._bin.readAsync(0,t.byteLength)}return t._data.then(l=>{try{return new Uint8Array(l.buffer,l.byteOffset+i,s)}catch(r){throw new Error(`${e}: ${r.message}`,{cause:r})}})}loadBufferViewAsync(e,t){const i=this._extensionsLoadBufferViewAsync(e,t);if(i)return i;if(t._data)return t._data;const s=re.Get(`${e}/buffer`,this._gltf.buffers,t.buffer);return t._data=this.loadBufferAsync(`/buffers/${s.index}`,s,t.byteOffset||0,t.byteLength),t._data}_loadAccessorAsync(e,t,i){if(t._data)return t._data;const s=Me._GetNumComponents(e,t.type),n=s*Al(t.componentType),l=s*t.count;if(t.bufferView==null)t._data=Promise.resolve(new i(l));else{const r=re.Get(`${e}/bufferView`,this._gltf.bufferViews,t.bufferView);t._data=this.loadBufferViewAsync(`/bufferViews/${r.index}`,r).then(o=>{if(t.componentType===5126&&!t.normalized&&(!r.byteStride||r.byteStride===n))return Me._GetTypedArray(e,t.componentType,o,t.byteOffset,l);{const c=new i(l);return Il(o,t.byteOffset||0,r.byteStride||n,s,t.componentType,c.length,t.normalized||!1,(f,u)=>{c[u]=f}),c}})}if(t.sparse){const r=t.sparse;t._data=t._data.then(o=>{const c=o,f=re.Get(`${e}/sparse/indices/bufferView`,this._gltf.bufferViews,r.indices.bufferView),u=re.Get(`${e}/sparse/values/bufferView`,this._gltf.bufferViews,r.values.bufferView);return Promise.all([this.loadBufferViewAsync(`/bufferViews/${f.index}`,f),this.loadBufferViewAsync(`/bufferViews/${u.index}`,u)]).then(([d,_])=>{const g=Me._GetTypedArray(`${e}/sparse/indices`,r.indices.componentType,d,r.indices.byteOffset,r.count),E=s*r.count;let m;if(t.componentType===5126&&!t.normalized)m=Me._GetTypedArray(`${e}/sparse/values`,t.componentType,_,r.values.byteOffset,E);else{const C=Me._GetTypedArray(`${e}/sparse/values`,t.componentType,_,r.values.byteOffset,E);m=new i(E),Il(C,0,n,s,t.componentType,m.length,t.normalized||!1,(p,M)=>{m[M]=p})}let S=0;for(let C=0;C<g.length;C++){let p=g[C]*s;for(let M=0;M<s;M++)c[p++]=m[S++]}return c})})}return t._data}_loadFloatAccessorAsync(e,t){return this._loadAccessorAsync(e,t,Float32Array)}_loadIndicesAccessorAsync(e,t){if(t.type!=="SCALAR")throw new Error(`${e}/type: Invalid value ${t.type}`);if(t.componentType!==5121&&t.componentType!==5123&&t.componentType!==5125)throw new Error(`${e}/componentType: Invalid value ${t.componentType}`);if(t._data)return t._data;if(t.sparse){const i=Me._GetTypedArrayConstructor(`${e}/componentType`,t.componentType);t._data=this._loadAccessorAsync(e,t,i)}else{const i=re.Get(`${e}/bufferView`,this._gltf.bufferViews,t.bufferView);t._data=this.loadBufferViewAsync(`/bufferViews/${i.index}`,i).then(s=>Me._GetTypedArray(e,t.componentType,s,t.byteOffset,t.count))}return t._data}_loadVertexBufferViewAsync(e){if(e._babylonBuffer)return e._babylonBuffer;const t=this._babylonScene.getEngine();return e._babylonBuffer=this.loadBufferViewAsync(`/bufferViews/${e.index}`,e).then(i=>new _s(t,i,!1)),e._babylonBuffer}_loadVertexAccessorAsync(e,t,i){if(t._babylonVertexBuffer?.[i])return t._babylonVertexBuffer[i];t._babylonVertexBuffer||(t._babylonVertexBuffer={});const s=this._babylonScene.getEngine();if(t.sparse||t.bufferView==null)t._babylonVertexBuffer[i]=this._loadFloatAccessorAsync(e,t).then(n=>new A(s,n,i,!1));else{const n=re.Get(`${e}/bufferView`,this._gltf.bufferViews,t.bufferView);t._babylonVertexBuffer[i]=this._loadVertexBufferViewAsync(n).then(l=>{const r=Me._GetNumComponents(e,t.type);return new A(s,l,i,!1,void 0,n.byteStride,void 0,t.byteOffset,r,t.componentType,t.normalized,!0,void 0,!0)})}return t._babylonVertexBuffer[i]}_loadMaterialMetallicRoughnessPropertiesAsync(e,t,i){const s=new Array,n=this._getOrCreateMaterialAdapter(i);return t&&(t.baseColorFactor?(n.baseColor=oe.FromArray(t.baseColorFactor),n.geometryOpacity=t.baseColorFactor[3]):n.baseColor=oe.White(),n.baseMetalness=t.metallicFactor==null?1:t.metallicFactor,n.specularRoughness=t.roughnessFactor==null?1:t.roughnessFactor,t.baseColorTexture&&s.push(this.loadTextureInfoAsync(`${e}/baseColorTexture`,t.baseColorTexture,l=>{l.name=`${i.name} (Base Color)`,n.baseColorTexture=l})),t.metallicRoughnessTexture&&(t.metallicRoughnessTexture.nonColorData=!0,s.push(this.loadTextureInfoAsync(`${e}/metallicRoughnessTexture`,t.metallicRoughnessTexture,l=>{l.name=`${i.name} (Metallic Roughness)`,n.baseMetalnessTexture=l,n.specularRoughnessTexture=l})),n.useRoughnessFromMetallicTextureGreen=!0,n.useMetallicFromMetallicTextureBlue=!0)),Promise.all(s).then(()=>{})}_loadMaterialAsync(e,t,i,s,n=()=>{}){const l=this._extensionsLoadMaterialAsync(e,t,i,s,n);if(l)return l;t._data=t._data||{};let r=t._data[s];if(!r){this.logOpen(`${e} ${t.name||""}`);const o=this.createMaterial(e,t,s);r={babylonMaterial:o,babylonMeshes:[],promise:this.loadMaterialPropertiesAsync(e,t,o)},t._data[s]=r,Me.AddPointerMetadata(o,e),this._parent.onMaterialLoadedObservable.notifyObservers(o),this.logClose()}return i&&(r.babylonMeshes.push(i),i.onDisposeObservable.addOnce(()=>{const o=r.babylonMeshes.indexOf(i);o!==-1&&r.babylonMeshes.splice(o,1)})),n(r.babylonMaterial),r.promise.then(()=>r.babylonMaterial)}_selectImplForGltfMaterial(e){if(this.parent.useOpenPBR||e.extensions?.KHR_materials_openpbr){const i=this._pbrMaterialImpls.get("openpbr");if(i)return i}const t=this._pbrMaterialImpls.get("pbr");if(t)return t;throw new Error("No PBR material implementation loaded")}_getDefaultImpl(){if(this.parent.useOpenPBR){const t=this._pbrMaterialImpls.get("openpbr");if(t)return t}const e=this._pbrMaterialImpls.get("pbr")??this._pbrMaterialImpls.values().next().value;if(e)return e;throw new Error("No PBR material implementation loaded")}_createDefaultMaterial(e,t,i){const s=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new i.materialClass(e,this._babylonScene));s._parentContainer=this._assetContainer,s.fillMode=t,s.transparencyMode=i.materialClass.MATERIAL_OPAQUE;const n=this._getOrCreateMaterialAdapter(s);return n.transparencyAsAlphaCoverage=this._parent.transparencyAsCoverage,n.baseMetalness=1,n.specularRoughness=1,s}createMaterial(e,t,i){const s=this._extensionsCreateMaterial(e,t,i);if(s)return s;const n=t.name||`material${t.index}`;return this._createDefaultMaterial(n,i,this._selectImplForGltfMaterial(t))}loadMaterialPropertiesAsync(e,t,i){const s=this._extensionsLoadMaterialPropertiesAsync(e,t,i);if(s)return s;const n=new Array;return n.push(this.loadMaterialBasePropertiesAsync(e,t,i)),t.pbrMetallicRoughness&&n.push(this._loadMaterialMetallicRoughnessPropertiesAsync(`${e}/pbrMetallicRoughness`,t.pbrMetallicRoughness,i)),this.loadMaterialAlphaProperties(e,t,i),Promise.all(n).then(()=>{})}loadMaterialBasePropertiesAsync(e,t,i){const s=new Array,n=this._getOrCreateMaterialAdapter(i);n.emissionColor=t.emissiveFactor?oe.FromArray(t.emissiveFactor):new oe(0,0,0),t.doubleSided&&(n.backFaceCulling=!1,n.twoSidedLighting=!0),t.normalTexture&&(t.normalTexture.nonColorData=!0,s.push(this.loadTextureInfoAsync(`${e}/normalTexture`,t.normalTexture,c=>{c.name=`${i.name} (Normal)`,n.geometryNormalTexture=c,t.normalTexture?.scale!=null&&(c.level=t.normalTexture.scale)})),n.setNormalMapInversions(!this._babylonScene.useRightHandedSystem,this._babylonScene.useRightHandedSystem));let l,r=1,o;return t.occlusionTexture&&(t.occlusionTexture.nonColorData=!0,s.push(this.loadTextureInfoAsync(`${e}/occlusionTexture`,t.occlusionTexture,c=>{c.name=`${i.name} (Occlusion)`,l=c})),t.occlusionTexture.strength!=null&&(r=t.occlusionTexture.strength)),t.emissiveTexture&&s.push(this.loadTextureInfoAsync(`${e}/emissiveTexture`,t.emissiveTexture,c=>{c.name=`${i.name} (Emissive)`,o=c})),Promise.all(s).then(()=>{l&&(n.ambientOcclusionTexture=l,n.ambientOcclusionTextureStrength=r),o&&(n.emissionColorTexture=o)})}loadMaterialAlphaProperties(e,t,i){if(this._pbrMaterialImpls.size===0)throw new Error(`${e}: Material type not supported`);const s=this._getOrCreateMaterialAdapter(i),n=s.baseColorTexture;switch(t.alphaMode||"OPAQUE"){case"OPAQUE":{i.transparencyMode=de.MATERIAL_OPAQUE,i.alpha=1;break}case"MASK":{i.transparencyMode=de.MATERIAL_ALPHATEST,s.alphaCutOff=t.alphaCutoff==null?.5:t.alphaCutoff,n&&(n.hasAlpha=!0,s.useAlphaFromBaseColorTexture=!0);break}case"BLEND":{i.transparencyMode=de.MATERIAL_ALPHABLEND,n&&(n.hasAlpha=!0,s.useAlphaFromBaseColorTexture=!0);break}default:throw new Error(`${e}/alphaMode: Invalid value (${t.alphaMode})`)}}loadTextureInfoAsync(e,t,i=()=>{}){const s=this._extensionsLoadTextureInfoAsync(e,t,i);if(s)return s.then(r=>{const o=this._gltf.textures?.[t.index];return o&&this._trackTexture(o,r),r});if(this.logOpen(`${e}`),t.texCoord>=6)throw new Error(`${e}/texCoord: Invalid value (${t.texCoord})`);const n=re.Get(`${e}/index`,this._gltf.textures,t.index);n._textureInfo=t;const l=this._loadTextureAsync(`/textures/${t.index}`,n,r=>{r.coordinatesIndex=t.texCoord||0,Me.AddPointerMetadata(r,e),this._parent.onTextureLoadedObservable.notifyObservers(r),i(r)});return this.logClose(),l}_loadTextureAsync(e,t,i=()=>{}){const s=c=>{this._trackTexture(t,c),i(c)},n=this._extensionsLoadTextureAsync(e,t,s);if(n)return n;this.logOpen(`${e} ${t.name||""}`);const l=t.sampler==null?Me.DefaultSampler:re.Get(`${e}/sampler`,this._gltf.samplers,t.sampler),r=re.Get(`${e}/source`,this._gltf.images,t.source),o=this._createTextureAsync(e,l,r,s,void 0,!t._textureInfo.nonColorData,t);return this.logClose(),o}_trackTexture(e,t,i,s){e._babylonTextures||(e._babylonTextures=[]),e._babylonTextures.includes(t)||e._babylonTextures.push(t),e._babylonTextureSources||(e._babylonTextureSources=[]);const n=e._babylonTextureSources.find(o=>o.babylonTexture===t),l=e._babylonTextureSources[e._babylonTextureSources.length-1],r=i??n?.imageIndex??l?.imageIndex;r!==void 0&&(n?(n.imageIndex=r,n.samplerIndex=s??n.samplerIndex??l?.samplerIndex):e._babylonTextureSources.push({babylonTexture:t,imageIndex:r,samplerIndex:s??l?.samplerIndex}))}_createTextureAsync(e,t,i,s=()=>{},n,l,r){const o=this._loadSampler(`/samplers/${t.index}`,t),c=new Array,f=new Qh,u={noMipmap:o.noMipMaps,invertY:!1,samplingMode:o.samplingMode,onLoad:()=>{this._disposed||f.resolve()},onError:(E,m)=>{this._disposed||f.reject(new Error(`${e}: ${m&&m.message?m.message:E||"Failed to load texture"}`))},mimeType:i.mimeType??Ju(i.uri??""),loaderOptions:n,useSRGBBuffer:!!l&&this._parent.useSRGBBuffers},d=this._babylonScene._executeWithBlockedEntityCollection(!!this._assetContainer,()=>new ge(null,this._babylonScene,u));r&&this._trackTexture(r,d,i.index,t.index>=0?t.index:void 0),d._parentContainer=this._assetContainer,c.push(f.promise);const _=i.uri&&!Sl(i.uri)?i.uri:void 0,g=_??`${this._fileName}#image${i.index}`;if(c.push(this.loadImageAsync(`/images/${i.index}`,i).then(E=>{const m=`data:${this._uniqueRootUrl}${g}`;d.updateURL(m,E);const S=d.getInternalTexture();S&&(S.label=i.name)})),d.wrapU=o.wrapU,d.wrapV=o.wrapV,s(d),this._parent.useGltfTextureNames){const E=i.name||_||`image${i.index}`;d.name=E}return Promise.all(c).then(()=>d)}_loadSampler(e,t){return t._data||(t._data={noMipMaps:t.minFilter===9728||t.minFilter===9729,samplingMode:Me._GetTextureSamplingMode(e,t),wrapU:Me._GetTextureWrapMode(`${e}/wrapS`,t.wrapS),wrapV:Me._GetTextureWrapMode(`${e}/wrapT`,t.wrapT)}),t._data}loadImageAsync(e,t){if(!t._data){if(this.logOpen(`${e} ${t.name||""}`),t.uri)t._data=this.loadUriAsync(`${e}/uri`,t,t.uri);else{const i=re.Get(`${e}/bufferView`,this._gltf.bufferViews,t.bufferView);t._data=this.loadBufferViewAsync(`/bufferViews/${i.index}`,i)}this.logClose()}return t._data}loadUriAsync(e,t,i){const s=this._extensionsLoadUriAsync(e,t,i);if(s)return s;if(!this._parent._isPreprocessUrlAsyncSet&&!Me._ValidateUri(i))throw new Error(`${e}: '${i}' is invalid`);if(Sl(i)){const n=new Uint8Array(El(i));return this.log(`${e}: Decoded ${i.substring(0,64)}... (${n.length} bytes)`),Promise.resolve(n)}return this.log(`${e}: Loading ${i}`),this._parent.preprocessUrlAsync(this._rootUrl+i,this._rootUrl??void 0).then(n=>new Promise((l,r)=>{this._parent._loadFile(this._babylonScene,n,o=>{this._disposed||(this.log(`${e}: Loaded ${i} (${o.byteLength} bytes)`),l(new Uint8Array(o)))},!0,o=>{r(new $u(`${e}: Failed to load '${i}'${o?": "+o.status+" "+o.statusText:""}`,o))})}))}static AddPointerMetadata(e,t){e.metadata=e.metadata||{};const i=e._internalMetadata=e._internalMetadata||{},s=i.gltf=i.gltf||{};(s.pointers=s.pointers||[]).push(t)}static _GetTextureWrapMode(e,t){switch(t=t??10497,t){case 33071:return ge.CLAMP_ADDRESSMODE;case 33648:return ge.MIRROR_ADDRESSMODE;case 10497:return ge.WRAP_ADDRESSMODE;default:return se.Warn(`${e}: Invalid value (${t})`),ge.WRAP_ADDRESSMODE}}static _GetTextureSamplingMode(e,t){const i=t.magFilter==null?9729:t.magFilter,s=t.minFilter==null?9987:t.minFilter;if(i===9729)switch(s){case 9728:return ge.LINEAR_NEAREST;case 9729:return ge.LINEAR_LINEAR;case 9984:return ge.LINEAR_NEAREST_MIPNEAREST;case 9985:return ge.LINEAR_LINEAR_MIPNEAREST;case 9986:return ge.LINEAR_NEAREST_MIPLINEAR;case 9987:return ge.LINEAR_LINEAR_MIPLINEAR;default:return se.Warn(`${e}/minFilter: Invalid value (${s})`),ge.LINEAR_LINEAR_MIPLINEAR}else switch(i!==9728&&se.Warn(`${e}/magFilter: Invalid value (${i})`),s){case 9728:return ge.NEAREST_NEAREST;case 9729:return ge.NEAREST_LINEAR;case 9984:return ge.NEAREST_NEAREST_MIPNEAREST;case 9985:return ge.NEAREST_LINEAR_MIPNEAREST;case 9986:return ge.NEAREST_NEAREST_MIPLINEAR;case 9987:return ge.NEAREST_LINEAR_MIPLINEAR;default:return se.Warn(`${e}/minFilter: Invalid value (${s})`),ge.NEAREST_NEAREST_MIPNEAREST}}static _GetTypedArrayConstructor(e,t){try{return eh(t)}catch(i){throw new Error(`${e}: ${i.message}`,{cause:i})}}static _GetTypedArray(e,t,i,s,n){const l=i.buffer;s=i.byteOffset+(s||0);const r=Me._GetTypedArrayConstructor(`${e}/componentType`,t),o=Al(t);return s%o!==0?(se.Warn(`${e}: Copying buffer as byte offset (${s}) is not a multiple of component type byte length (${o})`),new r(l.slice(s,s+n*o),0)):new r(l,s,n)}static _GetNumComponents(e,t){switch(t){case"SCALAR":return 1;case"VEC2":return 2;case"VEC3":return 3;case"VEC4":return 4;case"MAT2":return 4;case"MAT3":return 9;case"MAT4":return 16}throw new Error(`${e}: Invalid type (${t})`)}static _ValidateUri(e){return je.IsBase64(e)||e.indexOf("..")===-1}static _GetDrawMode(e,t){switch(t==null&&(t=4),t){case 0:return de.PointListDrawMode;case 1:return de.LineListDrawMode;case 2:return de.LineLoopDrawMode;case 3:return de.LineStripDrawMode;case 4:return de.TriangleFillMode;case 5:return de.TriangleStripDrawMode;case 6:return de.TriangleFanDrawMode}throw new Error(`${e}: Invalid mesh primitive mode (${t})`)}_compileMaterialsAsync(){this._parent._startPerformanceCounter("Compile materials");const e=new Array;if(this._gltf.materials){for(const t of this._gltf.materials)if(t._data)for(const i in t._data){const s=t._data[i];for(const n of s.babylonMeshes){n.computeWorldMatrix(!0);const l=s.babylonMaterial;e.push(l.forceCompilationAsync(n)),e.push(l.forceCompilationAsync(n,{useInstances:!0})),this._parent.useClipPlane&&(e.push(l.forceCompilationAsync(n,{clipPlane:!0})),e.push(l.forceCompilationAsync(n,{clipPlane:!0,useInstances:!0})))}}}return Promise.all(e).then(()=>{this._parent._endPerformanceCounter("Compile materials")})}_compileShadowGeneratorsAsync(){this._parent._startPerformanceCounter("Compile shadow generators");const e=new Array,t=this._babylonScene.lights;for(const i of t){const s=i.getShadowGenerator();s&&e.push(s.forceCompilationAsync())}return Promise.all(e).then(()=>{this._parent._endPerformanceCounter("Compile shadow generators")})}_forEachExtensions(e){for(const t of this._extensions)t.enabled&&e(t)}_applyExtensions(e,t,i){for(const s of this._extensions)if(s.enabled){const n=`${s.name}.${t}`,l=e;l._activeLoaderExtensionFunctions=l._activeLoaderExtensionFunctions||{};const r=l._activeLoaderExtensionFunctions;if(!r[n]){r[n]=!0;try{const o=i(s);if(o)return o}finally{delete r[n]}}}return null}_extensionsOnLoading(){this._forEachExtensions(e=>e.onLoading&&e.onLoading())}async _extensionsOnReadyAsync(){for(const e of this._extensions)e.enabled&&e.onReady&&await e.onReady()}_extensionsLoadSceneAsync(e,t){return this._applyExtensions(t,"loadScene",i=>i.loadSceneAsync&&i.loadSceneAsync(e,t))}_extensionsLoadNodeAsync(e,t,i){return this._applyExtensions(t,"loadNode",s=>s.loadNodeAsync&&s.loadNodeAsync(e,t,i))}_extensionsLoadCameraAsync(e,t,i){return this._applyExtensions(t,"loadCamera",s=>s.loadCameraAsync&&s.loadCameraAsync(e,t,i))}_extensionsLoadVertexDataAsync(e,t,i){return this._applyExtensions(t,"loadVertexData",s=>s._loadVertexDataAsync&&s._loadVertexDataAsync(e,t,i))}_extensionsLoadMeshPrimitiveAsync(e,t,i,s,n,l){return this._applyExtensions(n,"loadMeshPrimitive",r=>r._loadMeshPrimitiveAsync&&r._loadMeshPrimitiveAsync(e,t,i,s,n,l))}_extensionsLoadMaterialAsync(e,t,i,s,n){return this._applyExtensions(t,"loadMaterial",l=>l._loadMaterialAsync&&l._loadMaterialAsync(e,t,i,s,n))}_extensionsCreateMaterial(e,t,i){return this._applyExtensions(t,"createMaterial",s=>s.createMaterial&&s.createMaterial(e,t,i))}_extensionsLoadMaterialPropertiesAsync(e,t,i){return this._applyExtensions(t,"loadMaterialProperties",s=>s.loadMaterialPropertiesAsync&&s.loadMaterialPropertiesAsync(e,t,i))}_extensionsLoadTextureInfoAsync(e,t,i){return this._applyExtensions(t,"loadTextureInfo",s=>s.loadTextureInfoAsync&&s.loadTextureInfoAsync(e,t,i))}_extensionsLoadTextureAsync(e,t,i){return this._applyExtensions(t,"loadTexture",s=>s._loadTextureAsync&&s._loadTextureAsync(e,t,i))}_extensionsLoadAnimationAsync(e,t){return this._applyExtensions(t,"loadAnimation",i=>i.loadAnimationAsync&&i.loadAnimationAsync(e,t))}_extensionsLoadAnimationChannelAsync(e,t,i,s,n){return this._applyExtensions(i,"loadAnimationChannel",l=>l._loadAnimationChannelAsync&&l._loadAnimationChannelAsync(e,t,i,s,n))}_extensionsLoadSkinAsync(e,t,i){return this._applyExtensions(i,"loadSkin",s=>s._loadSkinAsync&&s._loadSkinAsync(e,t,i))}_extensionsLoadUriAsync(e,t,i){return this._applyExtensions(t,"loadUri",s=>s._loadUriAsync&&s._loadUriAsync(e,t,i))}_extensionsLoadBufferViewAsync(e,t){return this._applyExtensions(t,"loadBufferView",i=>i.loadBufferViewAsync&&i.loadBufferViewAsync(e,t))}_extensionsLoadBufferAsync(e,t,i,s){return this._applyExtensions(t,"loadBuffer",n=>n.loadBufferAsync&&n.loadBufferAsync(e,t,i,s))}static LoadExtensionAsync(e,t,i,s){if(!t.extensions)return null;const l=t.extensions[i];return l?s(`${e}/extensions/${i}`,l):null}static LoadExtraAsync(e,t,i,s){if(!t.extras)return null;const l=t.extras[i];return l?s(`${e}/extras/${i}`,l):null}isExtensionUsed(e){return!!this._gltf.extensionsUsed&&this._gltf.extensionsUsed.indexOf(e)!==-1}logOpen(e){this._parent._logOpen(e)}logClose(){this._parent._logClose()}log(e){this._parent._log(e)}startPerformanceCounter(e){this._parent._startPerformanceCounter(e)}endPerformanceCounter(e){this._parent._endPerformanceCounter(e)}}Me.DefaultSampler={index:-1};let pc=!1;function Pd(){pc||(pc=!0,nt._CreateGLTF2Loader=a=>new Me(a))}cd(),Pd(),pd();function Ec(a){return Math.floor(a/8)}function Tc(a){return 1<<a%8}class Fd{constructor(e){this.size=e,this._byteArray=new Uint8Array(Math.ceil(this.size/8))}get(e){if(e>=this.size)throw new RangeError("Bit index out of range");const t=Ec(e),i=Tc(e);return(this._byteArray[t]&i)!==0}set(e,t){if(e>=this.size)throw new RangeError("Bit index out of range");const i=Ec(e),s=Tc(e);t?this._byteArray[i]|=s:this._byteArray[i]&=~s}}function Bd(a){const e=[],t=a.length/3;for(let o=0;o<t;o++)e.push([a[o*3],a[o*3+1],a[o*3+2]]);const i=new Map;for(let o=0;o<e.length;o++){const c=e[o];for(const f of c){let u=i.get(f);u||i.set(f,u=[]),u.push(o)}}const s=new Fd(t),n=[],l=o=>{const c=[o];for(;c.length>0;){const f=c.pop();if(!s.get(f)){s.set(f,!0),n.push(e[f]);for(const u of e[f]){const d=i.get(u);if(!d)return;for(const _ of d)s.get(_)||c.push(_)}}}};for(let o=0;o<t;o++)s.get(o)||l(o);let r=0;for(const o of n)a[r++]=o[0],a[r++]=o[1],a[r++]=o[2]}var Ud=Object.freeze({__proto__:null,OptimizeIndices:Bd});class wd{get currentFrame(){return this._currentFrame}get _evaluatedFrom(){return this._playbackFrom}get _evaluatedTo(){return this._playbackTo}get _evaluatedProgress(){return this._playbackProgress}get _evaluatedSyncRoot(){return this._playbackSyncRoot}get _evaluatedJump(){return this._playbackJumped}get weight(){return this._weight}get currentValue(){return this._currentValue}get targetPath(){return this._targetPath}get target(){return this._currentActiveTarget}get isAdditive(){return this._host&&this._host.isAdditive}constructor(e,t,i,s){if(this._events=new Array,this._currentFrame=0,this._originalValue=new Array,this._originalBlendValue=null,this._offsetsCache={},this._highLimitsCache={},this._stopped=!1,this._blendingFactor=0,this._currentValue=null,this._currentActiveTarget=null,this._directTarget=null,this._targetPath="",this._weight=1,this._absoluteFrameOffset=0,this._previousElapsedTime=0,this._yoyoDirection=1,this._previousAbsoluteFrame=0,this._playbackFrom=0,this._playbackTo=0,this._playbackFrames=0,this._playbackProgress=0,this._playbackSyncRoot=null,this._playbackJumped=!1,this._playbackSyncMasterPlayed=0,this._playbackSyncMasterFrame=0,this._targetIsArray=!1,this._coreRuntimeAnimation=null,this._animation=t,this._target=e,this._scene=i,this._host=s,this._activeTargets=[],t._runtimeAnimations.push(this),this._animationState={key:0,repeatCount:0,loopMode:this._getCorrectLoopMode()},this._animation.dataType===V.ANIMATIONTYPE_MATRIX&&(this._animationState.workValue=$.Zero()),this._keys=this._animation.getKeys(),this._minFrame=this._keys[0].frame,this._maxFrame=this._keys[this._keys.length-1].frame,this._minFrame!==0){const l={frame:0,value:this._keys[0].value};this._keys.splice(0,0,l)}if(this._target instanceof Array){let l=0;for(const r of this._target)this._preparePath(r,l),this._getOriginalValues(l),l++;this._targetIsArray=!0}else this._preparePath(this._target),this._getOriginalValues(),this._targetIsArray=!1,this._directTarget=this._activeTargets[0];const n=t.getEvents();if(n&&n.length>0)for(const l of n)this._events.push(l._clone());this._enableBlending=e&&e.animationPropertiesOverride?e.animationPropertiesOverride.enableBlending:this._animation.enableBlending}_preparePath(e,t=0){const i=this._animation.targetPropertyPath;if(i.length>1){let s=e;for(let n=0;n<i.length-1;n++){const l=i[n];if(s=s[l],s===void 0)throw new Error(`Invalid property (${l}) in property path (${i.join(".")})`)}this._targetPath=i[i.length-1],this._activeTargets[t]=s}else this._targetPath=i[0],this._activeTargets[t]=e;if(this._activeTargets[t][this._targetPath]===void 0)throw new Error(`Invalid property (${this._targetPath}) in property path (${i.join(".")})`)}get animation(){return this._animation}reset(e=!1){if(e)if(this._target instanceof Array){let t=0;for(const i of this._target)this._originalValue[t]!==void 0&&this._setValue(i,this._activeTargets[t],this._originalValue[t],-1,t),t++}else this._originalValue[0]!==void 0&&this._setValue(this._target,this._directTarget,this._originalValue[0],-1,0);this._offsetsCache={},this._highLimitsCache={},this._currentFrame=0,this._blendingFactor=0;for(let t=0;t<this._events.length;t++)this._events[t].isDone=!1}isStopped(){return this._stopped}dispose(){const e=this._animation.runtimeAnimations.indexOf(this);e>-1&&this._animation.runtimeAnimations.splice(e,1)}setValue(e,t){if(this._targetIsArray){for(let i=0;i<this._target.length;i++){const s=this._target[i];this._setValue(s,this._activeTargets[i],e,t,i)}return}this._setValue(this._target,this._directTarget,e,t,0)}_getOriginalValues(e=0){let t;const i=this._activeTargets[e];if(V.InheritOriginalValueFromActiveAnimations){const s=this._scene._activeAnimatables;for(let n=0;n<s.length;n++){const l=s[n]._runtimeAnimations;for(let r=0;r<l.length;r++){const o=l[r];if(o!==this&&o._targetPath===this._targetPath){for(let c=0;c<o._activeTargets.length;c++)if(o._activeTargets[c]===i&&o._originalValue[c]!==void 0){o._originalValue[c]&&o._originalValue[c].clone?this._originalValue[e]=o._originalValue[c].clone():this._originalValue[e]=o._originalValue[c];return}}}}}i.getLocalMatrix&&this._targetPath==="_matrix"?t=i.getLocalMatrix():t=i[this._targetPath],t&&t.clone?this._originalValue[e]=t.clone():this._originalValue[e]=t}_registerTargetForLateAnimationBinding(e,t){const i=e.target;this._scene._registeredForLateAnimationBindings.pushNoDuplicate(i),i._lateAnimationHolders||(i._lateAnimationHolders={}),i._lateAnimationHolders[e.targetPath]||(i._lateAnimationHolders[e.targetPath]={totalWeight:0,totalAdditiveWeight:0,animations:[],additiveAnimations:[],originalValue:t}),e.isAdditive?(i._lateAnimationHolders[e.targetPath].additiveAnimations.push(e),i._lateAnimationHolders[e.targetPath].totalAdditiveWeight+=e.weight):(i._lateAnimationHolders[e.targetPath].animations.push(e),i._lateAnimationHolders[e.targetPath].totalWeight+=e.weight)}_setValue(e,t,i,s,n){const l=this._scene._animationWrites,r=this._scene._animationWriteCount++;let o=l[r];if(o||(o=l[r]={runtimeAnimation:this,target:e,weight:s,additive:!1,blendingFactor:1,carried:!1}),o.runtimeAnimation=this,o.target=e,o.weight=s,o.additive=this.isAdditive,o.carried=!1,this._currentActiveTarget=t,this._weight=s,this._enableBlending&&this._blendingFactor<=1){if(!this._originalBlendValue){const f=t[this._targetPath];f.clone?this._originalBlendValue=f.clone():this._originalBlendValue=f}this._originalBlendValue.m?V.AllowMatrixDecomposeForInterpolation?this._currentValue?$.DecomposeLerpToRef(this._originalBlendValue,i,this._blendingFactor,this._currentValue):this._currentValue=$.DecomposeLerp(this._originalBlendValue,i,this._blendingFactor):this._currentValue?$.LerpToRef(this._originalBlendValue,i,this._blendingFactor,this._currentValue):this._currentValue=$.Lerp(this._originalBlendValue,i,this._blendingFactor):this._currentValue=V._UniversalLerp(this._originalBlendValue,i,this._blendingFactor);const c=e&&e.animationPropertiesOverride?e.animationPropertiesOverride.blendingSpeed:this._animation.blendingSpeed;o.blendingFactor=this._blendingFactor,this._blendingFactor+=c}else o.blendingFactor=1,this._currentValue?this._currentValue.copyFrom?this._currentValue.copyFrom(i):this._currentValue=i:i?.clone?this._currentValue=i.clone():this._currentValue=i;s!==-1?this._registerTargetForLateAnimationBinding(this,this._originalValue[n]):this._animationState.loopMode===V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT?this._currentValue.addToRef?this._currentValue.addToRef(this._originalValue[n],t[this._targetPath]):t[this._targetPath]=this._originalValue[n]+this._currentValue:t[this._targetPath]=this._currentValue,e.markAsDirty&&e.markAsDirty(this._animation.targetProperty)}_getCorrectLoopMode(){return this._target&&this._target.animationPropertiesOverride?this._target.getClassName?.()==="MorphTarget"&&this._target._animationPropertiesOverride==null?this._animation.loopMode:this._target.animationPropertiesOverride.loopMode:this._animation.loopMode}goToFrame(e,t=-1){const i=this._animation.getKeys();e<i[0].frame?e=i[0].frame:e>i[i.length-1].frame&&(e=i[i.length-1].frame);const s=this._events;if(s.length)for(let l=0;l<s.length;l++)s[l].onlyOnce||(s[l].isDone=s[l].frame<e);this._currentFrame=e;const n=this._animation._interpolate(e,this._animationState);this.setValue(n,t)}_prepareForSpeedRatioChange(e){const t=this._previousElapsedTime*(this._animation.framePerSecond*e)/1e3;this._absoluteFrameOffset=this._previousAbsoluteFrame-t}animate(e,t,i,s,n,l=-1){const r=this._animation,o=r.targetPropertyPath;if(!o||o.length<1)return this._stopped=!0,!1;let c=!0,f;const u=this._events;let d;if(this._coreRuntimeAnimation)d=i-t,f=this._coreRuntimeAnimation.currentFrame,this._currentFrame=f,this._animationState.repeatCount=this._coreRuntimeAnimation._animationState.repeatCount,this._animationState.highLimitValue=this._coreRuntimeAnimation._animationState.highLimitValue,this._animationState.offsetValue=this._coreRuntimeAnimation._animationState.offsetValue,this._playbackFrom=this._coreRuntimeAnimation._playbackFrom,this._playbackTo=this._coreRuntimeAnimation._playbackTo,this._playbackFrames=this._coreRuntimeAnimation._playbackFrames,this._playbackProgress=this._coreRuntimeAnimation._playbackProgress,this._playbackJumped=this._coreRuntimeAnimation._playbackJumped,this._playbackSyncRoot=this._coreRuntimeAnimation._playbackSyncRoot;else{(t<this._minFrame||t>this._maxFrame)&&(t=this._minFrame),(i<this._minFrame||i>this._maxFrame)&&(i=this._maxFrame),d=i-t;let g,E=e*(r.framePerSecond*n)/1e3+this._absoluteFrameOffset,m=0,S=!1;const C=s&&this._animationState.loopMode===V.ANIMATIONLOOPMODE_YOYO;if(C){const D=(E-t)/d,L=Math.sin(D*Math.PI);E=Math.abs(L)*d+t;const B=L>=0?1:-1;this._yoyoDirection!==B&&(S=!0),this._yoyoDirection=B}if(this._previousElapsedTime=e,this._previousAbsoluteFrame=E,!s&&i>=t&&(E>=d&&n>0||E<=0&&n<0))c=!1,m=r.evaluate(i);else if(!s&&t>=i&&(E<=d&&n<0||E>=0&&n>0))c=!1,m=r.evaluate(t);else if(this._animationState.loopMode!==V.ANIMATIONLOOPMODE_CYCLE){const D=i.toString()+t.toString();if(!this._offsetsCache[D]){this._animationState.repeatCount=0,this._animationState.loopMode=V.ANIMATIONLOOPMODE_CYCLE;const L=r._interpolate(t,this._animationState),H=r._interpolate(i,this._animationState);switch(this._animationState.loopMode=this._getCorrectLoopMode(),r.dataType){case V.ANIMATIONTYPE_FLOAT:this._offsetsCache[D]=H-L;break;case V.ANIMATIONTYPE_QUATERNION:this._offsetsCache[D]=H.subtract(L);break;case V.ANIMATIONTYPE_VECTOR3:this._offsetsCache[D]=H.subtract(L);break;case V.ANIMATIONTYPE_VECTOR2:this._offsetsCache[D]=H.subtract(L);break;case V.ANIMATIONTYPE_SIZE:this._offsetsCache[D]=H.subtract(L);break;case V.ANIMATIONTYPE_COLOR3:this._offsetsCache[D]=H.subtract(L);break;case V.ANIMATIONTYPE_COLOR4:this._offsetsCache[D]=H.subtract(L);break}this._highLimitsCache[D]=H}m=this._highLimitsCache[D],g=this._offsetsCache[D]}if(g===void 0)switch(r.dataType){case V.ANIMATIONTYPE_FLOAT:g=0;break;case V.ANIMATIONTYPE_QUATERNION:g=Dl;break;case V.ANIMATIONTYPE_VECTOR3:g=Nl;break;case V.ANIMATIONTYPE_VECTOR2:g=yl;break;case V.ANIMATIONTYPE_SIZE:g=Ol;break;case V.ANIMATIONTYPE_COLOR3:g=Ll;break;case V.ANIMATIONTYPE_COLOR4:g=Pl;break}const p=this._host?this._host.syncRoot:null;let M=this._playbackFrames,R=!1;if(p){const D=p.toFrame-p.fromFrame,L=p.masterFrame,H=(L-p.fromFrame)/D;f=t+d*H;const B=p.getAnimations()[0];if(B&&D!==0){const F=d*H,j=B._playbackTo-B._playbackFrom;if(j!==0&&B._playbackFrom<=p.fromFrame&&B._playbackTo>=p.toFrame){const ce=Math.round((B._playbackFrames-(B._currentFrame-B._playbackFrom))/j);M=d*ce+F}else R=(L-this._playbackSyncMasterFrame)*(B._playbackFrames-this._playbackSyncMasterPlayed)<0,M=F;R=R||B._playbackJumped,this._playbackSyncMasterPlayed=B._playbackFrames,this._playbackSyncMasterFrame=L}}else E>0&&t>i||E<0&&t<i?f=c&&d!==0?i+E%d:t:f=c&&d!==0?t+E%d:i;if(!C&&(n>0&&this.currentFrame>f||n<0&&this.currentFrame<f)||C&&S){this._onLoop();for(let D=0;D<u.length;D++)u[D].onlyOnce||(u[D].isDone=!1);this._animationState.key=n>0?0:r.getKeys().length-1}this._currentFrame=f,this._animationState.repeatCount=d===0?0:E/d>>0,this._animationState.highLimitValue=m,this._animationState.offsetValue=g,this._playbackFrom=t,this._playbackTo=i,this._playbackJumped=R,this._playbackSyncRoot=p;let b;if(p)b=M;else if(c)C?b=f===t&&E===i?d:f-t:b=E;else{const D=d!==0?Math.floor(this._playbackFrames/d):0;b=(f===i?D+1:D)*d}this._playbackFrames=b,this._playbackProgress=this._animationState.loopMode===V.ANIMATIONLOOPMODE_CONSTANT&&this._animationState.repeatCount>0?d:b}const _=r._interpolate(f,this._animationState);if(this.setValue(_,l),u.length){for(let g=0;g<u.length;g++)if(d>=0&&f>=u[g].frame&&u[g].frame>=t||d<0&&f<=u[g].frame&&u[g].frame<=t){const E=u[g];E.isDone||(E.onlyOnce&&(u.splice(g,1),g--),E.isDone=!0,E.action(f))}}return c||(this._stopped=!0),c}}class Yi{get syncRoot(){return this._syncRoot}get masterFrame(){return this._runtimeAnimations.length===0?0:this._runtimeAnimations[0].currentFrame}get weight(){return this._weight}set weight(e){if(e===-1){this._weight=-1;return}this._weight=Math.min(Math.max(e,0),1)}get speedRatio(){return this._speedRatio}set speedRatio(e){for(let t=0;t<this._runtimeAnimations.length;t++)this._runtimeAnimations[t]._prepareForSpeedRatioChange(e);this._speedRatio=e,this._goToFrame!==null&&this.goToFrame(this._goToFrame)}get elapsedTime(){return this._localDelayOffset===null?0:this._scene._animationTime-this._localDelayOffset}constructor(e,t,i=0,s=100,n=!1,l=1,r,o,c,f=!1,u=0){this.target=t,this.fromFrame=i,this.toFrame=s,this.loopAnimation=n,this.onAnimationEnd=r,this.onAnimationLoop=c,this.isAdditive=f,this.playOrder=u,this._localDelayOffset=null,this._pausedDelay=null,this._manualJumpDelay=null,this._runtimeAnimations=new Array,this._paused=!1,this._speedRatio=1,this._weight=-1,this._previousWeight=-1,this._syncRoot=null,this._frameToSyncFromJump=null,this._goToFrame=null,this.disposeOnEnd=!0,this.animationStarted=!1,this.onAnimationEndObservable=new ue,this.onAnimationLoopObservable=new ue,this._scene=e,o&&this.appendAnimations(t,o),this._speedRatio=l,e._activeAnimatables.push(this)}syncWith(e){if(this._syncRoot=e,e){const t=this._scene._activeAnimatables.indexOf(this);t>-1&&(this._scene._activeAnimatables.splice(t,1),this._scene._activeAnimatables.push(this))}return this}getAnimations(){return this._runtimeAnimations}appendAnimations(e,t){for(let i=0;i<t.length;i++){const s=t[i],n=new wd(e,s,this._scene,this);n._onLoop=()=>{this.onAnimationLoopObservable.notifyObservers(this),this.onAnimationLoop&&this.onAnimationLoop()},this._runtimeAnimations.push(n)}}getAnimationByTargetProperty(e){const t=this._runtimeAnimations;for(let i=0;i<t.length;i++)if(t[i].animation.targetProperty===e)return t[i].animation;return null}getRuntimeAnimationByTargetProperty(e){const t=this._runtimeAnimations;for(let i=0;i<t.length;i++)if(t[i].animation.targetProperty===e)return t[i];return null}reset(){const e=this._runtimeAnimations;for(let t=0;t<e.length;t++)e[t].reset(!0);this._localDelayOffset=null,this._pausedDelay=null}enableBlending(e){const t=this._runtimeAnimations;for(let i=0;i<t.length;i++)t[i].animation.enableBlending=!0,t[i].animation.blendingSpeed=e}disableBlending(){const e=this._runtimeAnimations;for(let t=0;t<e.length;t++)e[t].animation.enableBlending=!1}goToFrame(e,t=!1){const i=this._runtimeAnimations;if(i[0]){const s=i[0].animation.framePerSecond;this._frameToSyncFromJump=this._frameToSyncFromJump??i[0].currentFrame;const n=this.speedRatio===0?0:(e-this._frameToSyncFromJump)/s*1e3/this.speedRatio;this._manualJumpDelay=-n}for(let s=0;s<i.length;s++)i[s].goToFrame(e,t?this._weight:-1);this._goToFrame=e}get paused(){return this._paused}pause(){this._paused||(this._paused=!0)}restart(){this._paused=!1}_raiseOnAnimationEnd(){this.onAnimationEnd&&this.onAnimationEnd(),this.onAnimationEndObservable.notifyObservers(this)}stop(e,t,i=!1,s=!1){if(e||t){const n=this._scene._activeAnimatables.indexOf(this);if(n>-1){const l=this._runtimeAnimations;for(let r=l.length-1;r>=0;r--){const o=l[r];e&&o.animation.name!=e||t&&!t(o.target)||(o.dispose(),l.splice(r,1))}l.length==0&&(i||this._scene._activeAnimatables.splice(n,1),s||this._raiseOnAnimationEnd())}}else{const n=this._scene._activeAnimatables.indexOf(this);if(n>-1){i||this._scene._activeAnimatables.splice(n,1);const l=this._runtimeAnimations;for(let r=0;r<l.length;r++)l[r].dispose();this._runtimeAnimations.length=0,s||this._raiseOnAnimationEnd()}}}async waitAsync(){return await new Promise(e=>{this.onAnimationEndObservable.add(()=>{e(this)},void 0,void 0,this,!0)})}_animate(e){if(this._paused)return this.animationStarted=!1,this._pausedDelay===null&&(this._pausedDelay=e),!0;if(this._localDelayOffset===null?(this._localDelayOffset=e,this._pausedDelay=null):this._pausedDelay!==null&&(this._localDelayOffset+=e-this._pausedDelay,this._pausedDelay=null),this._manualJumpDelay!==null&&(this._localDelayOffset+=this.speedRatio<0?-this._manualJumpDelay:this._manualJumpDelay,this._manualJumpDelay=null,this._frameToSyncFromJump=null),this._goToFrame=null,!Yi.ProcessPausedAnimatables&&this._weight===0&&this._previousWeight===0)return!0;this._previousWeight=this._weight;let t=!1;const i=this._runtimeAnimations;let s;for(s=0;s<i.length;s++){const l=i[s].animate(e-this._localDelayOffset,this.fromFrame,this.toFrame,this.loopAnimation,this._speedRatio,this._weight);t=t||l}if(this.animationStarted=t,!t){if(this.disposeOnEnd)for(s=this._scene._activeAnimatables.indexOf(this),this._scene._activeAnimatables.splice(s,1),s=0;s<i.length;s++)i[s].dispose();this._raiseOnAnimationEnd(),this.disposeOnEnd&&(this.onAnimationEnd=null,this.onAnimationLoop=null,this.onAnimationLoopObservable.clear(),this.onAnimationEndObservable.clear())}return t}}Yi.ProcessPausedAnimatables=!1;function Vd(a){if(a.totalWeight===0&&a.totalAdditiveWeight===0)return a.originalValue;let e=1;const t=te.Vector3[0],i=te.Vector3[1],s=te.Quaternion[0];let n=0;const l=a.animations[0],r=a.originalValue;let o,c=!1;if(a.totalWeight<1)o=1-a.totalWeight,r.decompose(i,s,t);else{if(n=1,e=a.totalWeight,o=l.weight/e,o==1)if(a.totalAdditiveWeight)c=!0;else return l.currentValue;l.currentValue.decompose(i,s,t)}if(!c){i.scaleInPlace(o),t.scaleInPlace(o),s.scaleInPlace(o);for(let u=n;u<a.animations.length;u++){const d=a.animations[u];if(d.weight===0)continue;o=d.weight/e;const _=te.Vector3[2],g=te.Vector3[3],E=te.Quaternion[1];d.currentValue.decompose(g,E,_),g.scaleAndAddToRef(o,i),E.scaleAndAddToRef(he.Dot(s,E)>0?o:-o,s),_.scaleAndAddToRef(o,t)}s.normalize()}for(let u=0;u<a.additiveAnimations.length;u++){const d=a.additiveAnimations[u];if(d.weight===0)continue;const _=te.Vector3[2],g=te.Vector3[3],E=te.Quaternion[1];d.currentValue.decompose(g,E,_),g.multiplyToRef(i,g),G.LerpToRef(i,g,d.weight,i),s.multiplyToRef(E,E),he.SlerpToRef(s,E,d.weight,s),_.scaleAndAddToRef(d.weight,t)}const f=l?l._animationState.workValue:te.Matrix[0].clone();return $.ComposeToRef(i,s,t,f),f}function kd(a,e){if(a.totalWeight===0&&a.totalAdditiveWeight===0)return e;const t=a.animations[0],i=a.originalValue;let s=e;if(a.totalWeight===0&&a.totalAdditiveWeight>0)s.copyFrom(i);else if(a.animations.length===1){if(he.SlerpToRef(i,t.currentValue,Math.min(1,a.totalWeight),s),a.totalAdditiveWeight===0)return s}else if(a.animations.length>1){let n=1,l,r;if(a.totalWeight<1){const c=1-a.totalWeight;l=[],r=[],l.push(i),r.push(c)}else{if(a.animations.length===2&&(he.SlerpToRef(a.animations[0].currentValue,a.animations[1].currentValue,a.animations[1].weight/a.totalWeight,e),a.totalAdditiveWeight===0))return e;l=[],r=[],n=a.totalWeight}for(let c=0;c<a.animations.length;c++){const f=a.animations[c];l.push(f.currentValue),r.push(f.weight/n)}let o=0;for(let c=0;c<l.length;){if(!c){he.SlerpToRef(l[c],l[c+1],r[c+1]/(r[c]+r[c+1]),e),s=e,o=r[c]+r[c+1],c+=2;continue}o+=r[c],he.SlerpToRef(s,l[c],r[c]/o,s),c++}}for(let n=0;n<a.additiveAnimations.length;n++){const l=a.additiveAnimations[n];l.weight!==0&&(s.multiplyToRef(l.currentValue,te.Quaternion[0]),he.SlerpToRef(s,te.Quaternion[0],l.weight,s))}return s}function Gd(a){if(a._registeredForLateAnimationBindings.length){for(let e=0;e<a._registeredForLateAnimationBindings.length;e++){const t=a._registeredForLateAnimationBindings.data[e];for(const i in t._lateAnimationHolders){const s=t._lateAnimationHolders[i],n=s.animations[0],l=s.originalValue;if(l==null)continue;const r=V.AllowMatrixDecomposeForInterpolation&&l.m;let o=t[i];if(r)o=Vd(s);else if(l.w!==void 0)o=kd(s,o||he.Identity());else{let f=0,u=1;const d=n&&n._animationState.loopMode===V.ANIMATIONLOOPMODE_RELATIVE_FROM_CURRENT;if(s.totalWeight<1)d?o=l.clone?l.clone():l:n&&l.scale?o=l.scale(1-s.totalWeight):n?o=l*(1-s.totalWeight):l.clone?o=l.clone():o=l;else if(n){u=s.totalWeight;const _=n.weight/u;_!==1?n.currentValue.scale?o=n.currentValue.scale(_):o=n.currentValue*_:(s.animations.length>1||s.additiveAnimations.length>0)&&n.currentValue.clone?o=n.currentValue.clone():o=n.currentValue,d&&(o.addToRef?o.addToRef(l,o):o+=l),f=1}for(let _=f;_<s.animations.length;_++){const g=s.animations[_],E=g.weight/u;if(E)g.currentValue.scaleAndAddToRef?g.currentValue.scaleAndAddToRef(E,o):o+=g.currentValue*E;else continue}for(let _=0;_<s.additiveAnimations.length;_++){const g=s.additiveAnimations[_],E=g.weight;if(E)g.currentValue.scaleAndAddToRef?g.currentValue.scaleAndAddToRef(E,o):o+=g.currentValue*E;else continue}}t[i]=o}t._lateAnimationHolders={}}a._registeredForLateAnimationBindings.reset()}}function Hd(a,e){e&&(e.prototype.copyAnimationRange=function(t,i,s,n=!1,l=null){this.animations.length===0&&(this.animations.push(new V(this.name,"_matrix",t.animations[0].framePerSecond,V.ANIMATIONTYPE_MATRIX,0)),this.animations[0].setKeys([]));const r=t.animations[0].getRange(i);if(!r)return!1;const o=r.from,c=r.to,f=t.animations[0].getKeys(),u=t.length,d=t.getParent(),_=this.getParent(),g=n&&d&&u&&this.length&&u!==this.length,E=g&&_&&d?_.length/d.length:1,m=n&&!_&&l&&(l.x!==1||l.y!==1||l.z!==1),S=this.animations[0].getKeys();let C,p,M;for(let R=0,b=f.length;R<b;R++)C=f[R],C.frame>=o&&C.frame<=c&&(n?(M=C.value.clone(),g?(p=M.getTranslation(),M.setTranslation(p.scaleInPlace(E))):m&&l?(p=M.getTranslation(),M.setTranslation(p.multiplyInPlace(l))):M=C.value):M=C.value,S.push({frame:C.frame+s,value:M}));return this.animations[0].createRange(i,o+s,c+s),!0}),a&&(a.prototype._animate=function(t){const i=this._animationWrites,s=this._animationWriteCount;let n=0;for(let c=this._animationStepWriteCount;c<s;c++){const f=i[c];f.carried&&f.weight===-1||(f.carried=!0,i[c]=i[n],i[n]=f,n++)}for(let c=n;c<s;c++){const f=i[c];f.runtimeAnimation=null,f.target=null}if(this._animationWriteCount=n,this._animationStepWriteCount=0,this._animationStepEvaluated=!1,!this.animationsEnabled)return;const l=th.Now;if(!this._animationTimeLast){if(this._pendingData.length>0)return;this._animationTimeLast=l}this.deltaTime=t!==void 0?t:this.useConstantAnimationDeltaTime?16:(l-this._animationTimeLast)*this.animationTimeScale,this._animationTimeLast=l;const r=this._activeAnimatables;if(r.length===0)return;this._animationTime+=this.deltaTime;const o=this._animationTime;this._animationStepEvaluated=!0;for(let c=0;c<r.length;c++){const f=r[c];!f._animate(o)&&f.disposeOnEnd&&c--}Gd(this),this._animationStepWriteCount=this._animationWriteCount},a.prototype.sortActiveAnimatables=function(){this._activeAnimatables.sort((t,i)=>t.playOrder-i.playOrder)},a.prototype.beginWeightedAnimation=function(t,i,s,n=1,l,r=1,o,c,f,u,d=!1){const _=this.beginAnimation(t,i,s,l,r,o,c,!1,f,u,d);return _.weight=n,_},a.prototype.beginAnimation=function(t,i,s,n,l=1,r,o,c=!0,f,u,d=!1){if(l<0){const g=i;i=s,s=g,l=-l}i>s&&(l=-l),c&&this.stopAnimation(t,void 0,f),o||(o=new Yi(this,t,i,s,n,l,r,void 0,u,d));const _=f?f(t):!0;if(t.animations&&_&&o.appendAnimations(t,t.animations),t.getAnimatables){const g=t.getAnimatables();for(let E=0;E<g.length;E++)this.beginAnimation(g[E],i,s,n,l,r,o,c,f,u)}return o.reset(),o},a.prototype.beginHierarchyAnimation=function(t,i,s,n,l,r=1,o,c,f=!0,u,d,_=!1){const g=t.getDescendants(i),E=[];E.push(this.beginAnimation(t,s,n,l,r,o,c,f,u,void 0,_));for(const m of g)E.push(this.beginAnimation(m,s,n,l,r,o,c,f,u,void 0,_));return E},a.prototype.beginDirectAnimation=function(t,i,s,n,l,r=1,o,c,f=!1){if(r<0){const d=s;s=n,n=d,r=-r}return s>n&&(r=-r),new Yi(this,t,s,n,l,r,o,i,c,f)},a.prototype.beginDirectHierarchyAnimation=function(t,i,s,n,l,r,o,c,f,u=!1){const d=t.getDescendants(i),_=[];_.push(this.beginDirectAnimation(t,s,n,l,r,o,c,f,u));for(const g of d)_.push(this.beginDirectAnimation(g,s,n,l,r,o,c,f,u));return _},a.prototype.getAnimatableByTarget=function(t){for(let i=0;i<this._activeAnimatables.length;i++)if(this._activeAnimatables[i].target===t)return this._activeAnimatables[i];return null},a.prototype.getAllAnimatablesByTarget=function(t){const i=[];for(let s=0;s<this._activeAnimatables.length;s++)this._activeAnimatables[s].target===t&&i.push(this._activeAnimatables[s]);return i},a.prototype.stopAnimation=function(t,i,s){const n=this.getAllAnimatablesByTarget(t);for(const l of n)l.stop(i,s)},a.prototype.stopAllAnimations=function(){if(this._activeAnimatables){for(let t=0;t<this._activeAnimatables.length;t++)this._activeAnimatables[t].stop(void 0,void 0,!0);this._activeAnimatables.length=0}for(const t of this.animationGroups)t.stop()})}let Ac=!1;function Xd(){Ac||(Ac=!0,Hd(vl,me))}class Ic{getClassName(){return"TargetedAnimation"}constructor(e){this.parent=e,this.uniqueId=ih.UniqueId}serialize(){const e={};return e.animation=this.animation.serialize(),e.targetId=this.target.id,e.targetUniqueId=this.target.uniqueId,e}}class st{get mask(){return this._mask}set mask(e){this._mask!==e&&(this._mask=e,this.syncWithMask(!0))}syncWithMask(e=!1){if(!this.mask&&!e){this._numActiveAnimatables=this._targetedAnimations.length;return}this._numActiveAnimatables=0;for(let t=0;t<this._animatables.length;++t){const i=this._animatables[t];!this.mask||this.mask.disabled||this.mask.retainsTarget(i.target.name)?(this._numActiveAnimatables++,i.paused&&i.restart()):i.paused||i.pause()}}removeUnmaskedAnimations(){if(!(!this.mask||this.mask.disabled)){for(let e=0;e<this._animatables.length;++e){const t=this._animatables[e];this.mask.retainsTarget(t.target.name)||(t.stop(),this._animatables.splice(e,1),--e)}for(let e=0;e<this._targetedAnimations.length;e++){const t=this._targetedAnimations[e];this.mask.retainsTarget(t.target.name)||(this._targetedAnimations.splice(e,1),--e)}}}get from(){return this._from}set from(e){if(this._from!==e){this._from=e;for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];i.fromFrame=this._from}}}get to(){return this._to}set to(e){if(this._to!==e){this._to=e;for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];i.toFrame=this._to}}}get isStarted(){return this._isStarted}get isPlaying(){return this._isStarted&&!this._isPaused}get speedRatio(){return this._speedRatio}set speedRatio(e){if(this._speedRatio!==e){this._animatables[0]&&(this._retainedCurrentFrame=this._animatables[0].masterFrame),this._updateVirtualFrame(),this._speedRatio=e,this._virtualFrameStart=this._virtualFrame,this._virtualFrameStartTime=this._scene._animationTime;for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];i.speedRatio=this._speedRatio}}}get loopAnimation(){return this._loopAnimation}set loopAnimation(e){if(this._loopAnimation!==e){this._loopAnimation=e;for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];i.loopAnimation=this._loopAnimation}}}get isAdditive(){return this._isAdditive}set isAdditive(e){if(this._isAdditive!==e){this._isAdditive=e;for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];i.isAdditive=this._isAdditive}}}get weight(){return this._weight}set weight(e){this._weight!==e&&(this._weight=e,this.setWeightForAllAnimatables(this._weight))}get targetedAnimations(){return this._targetedAnimations}get animatables(){return this._animatables}get children(){return this._targetedAnimations}get playOrder(){return this._playOrder}set playOrder(e){if(this._playOrder!==e&&(this._playOrder=e,this._animatables.length>0)){for(let t=0;t<this._animatables.length;t++)this._animatables[t].playOrder=this._playOrder;this._scene.sortActiveAnimatables()}}get enableBlending(){return this._enableBlending}set enableBlending(e){if(this._enableBlending!==e&&(this._enableBlending=e,e!==null))for(let t=0;t<this._targetedAnimations.length;++t)this._targetedAnimations[t].animation.enableBlending=e}get blendingSpeed(){return this._blendingSpeed}set blendingSpeed(e){if(this._blendingSpeed!==e&&(this._blendingSpeed=e,e!==null))for(let t=0;t<this._targetedAnimations.length;++t)this._targetedAnimations[t].animation.blendingSpeed=e}getLength(e,t){e=e??this._from,t=t??this._to;const i=this.targetedAnimations[0].animation.framePerSecond*this._speedRatio;return(t-e)/i}getScene(){return this._scene}constructor(e,t=null,i=-1,s=0){this.name=e,this._targetedAnimations=new Array,this._animatables=new Array,this._from=Number.MAX_VALUE,this._to=-Number.MAX_VALUE,this._speedRatio=1,this._loopAnimation=!1,this._virtualFrame=0,this._virtualFrameStart=0,this._virtualFrameStartTime=0,this._virtualFrameRate=60,this._virtualFrameDirection=1,this._virtualFrameInitial=0,this._virtualFrameEnd=0,this._virtualSamplingObserver=null,this._usesVirtualSampling=!1,this._retainedCurrentFrame=0,this._isStopping=!1,this._isAdditive=!1,this._weight=-1,this._playOrder=0,this._enableBlending=null,this._blendingSpeed=null,this._numActiveAnimatables=0,this._shouldStart=!0,this._parentContainer=null,this.onAnimationEndObservable=new ue,this.onAnimationLoopObservable=new ue,this.onAnimationGroupLoopObservable=new ue,this.onAnimationGroupEndObservable=new ue,this.onAnimationGroupPauseObservable=new ue,this.onAnimationGroupPlayObservable=new ue,this.metadata=null,this._mask=null,this._animationLoopFlags=[],this._scene=t||bt.LastCreatedScene,this._weight=i,this._playOrder=s,this.uniqueId=this._scene.getUniqueId(),Xd(),this._scene.addAnimationGroup(this)}addTargetedAnimation(e,t){const i=new Ic(this);i.animation=e,i.target=t;const s=e.getKeys();return this._from>s[0].frame&&(this._from=s[0].frame),this._to<s[s.length-1].frame&&(this._to=s[s.length-1].frame),this._enableBlending!==null&&(e.enableBlending=this._enableBlending),this._blendingSpeed!==null&&(e.blendingSpeed=this._blendingSpeed),this._targetedAnimations.push(i),this._shouldStart=!0,i}removeTargetedAnimation(e){for(let t=this._targetedAnimations.length-1;t>-1;t--)this._targetedAnimations[t].animation===e&&this._targetedAnimations.splice(t,1)}normalize(e=null,t=null){e==null&&(e=this._from),t==null&&(t=this._to);for(let i=0;i<this._targetedAnimations.length;i++){const n=this._targetedAnimations[i].animation.getKeys(),l=n[0],r=n[n.length-1];if(l.frame>e){const o={frame:e,value:l.value,inTangent:l.inTangent,outTangent:l.outTangent,interpolation:l.interpolation};n.splice(0,0,o)}if(r.frame<t){const o={frame:t,value:r.value,inTangent:r.inTangent,outTangent:r.outTangent,interpolation:r.interpolation};n.push(o)}}return this._from=e,this._to=t,this}_processLoop(e,t,i){e.onAnimationLoop=()=>{this.onAnimationLoopObservable.notifyObservers(t),!this._animationLoopFlags[i]&&(this._animationLoopFlags[i]=!0,this._animationLoopCount++,this._animationLoopCount===this._numActiveAnimatables&&(this.onAnimationGroupLoopObservable.notifyObservers(this),this._animationLoopCount=0,this._animationLoopFlags.length=0))}}start(e=!1,t=1,i,s,n){return this._start(e,t,i,s,n,!1)}startWithVirtualTimeline(e=!1,t=1,i,s,n){return this._start(e,t,i,s,n,!0)}_start(e,t,i,s,n,l){if(this._isStarted||this._targetedAnimations.length===0)return this;this._loopAnimation=e;const r=i??this._from,o=s??this._to;this._virtualFrame=r,this._virtualFrameStart=r,this._virtualFrameStartTime=this._scene._animationTime,this._virtualFrameRate=this._targetedAnimations[0]?.animation.framePerSecond??60,this._virtualFrameDirection=o<r?-1:1,this._virtualFrameInitial=r,this._virtualFrameEnd=o;const c=l?this._mapVirtualFrame(r):r,f=l?Number.isFinite(o)?this._mapVirtualFrame(o):o<r?0:this._to:o;this._retainedCurrentFrame=c,this._usesVirtualSampling=l&&(c!==r||f!==o);const u=this._usesVirtualSampling?this._virtualFrameDirection>0?0:this._to:c,d=this._usesVirtualSampling?this._virtualFrameDirection>0?this._to:0:f;this._shouldStart=!1,this._animationLoopCount=0,this._animationLoopFlags.length=0;for(let _=0;_<this._targetedAnimations.length;_++){const g=this._targetedAnimations[_],E=this._scene.beginDirectAnimation(g.target,[g.animation],u,d,this._usesVirtualSampling||e,t,void 0,void 0,n!==void 0?n:this._isAdditive);E.weight=this._weight,E.playOrder=this._playOrder,E.onAnimationEnd=()=>{this.onAnimationEndObservable.notifyObservers(g),this._checkAnimationGroupEnded(E)},this._processLoop(E,g,_),this._animatables.push(E),this._usesVirtualSampling&&this._isTargetRetainedByMask(E.target)&&E.goToFrame(c)}return this.syncWithMask(),this._scene.sortActiveAnimatables(),this._speedRatio=t,this._isStarted=!0,this._isPaused=!1,this._usesVirtualSampling&&(this._virtualSamplingObserver=this._scene.onAfterAnimationsObservable.add(()=>{this._sampleVirtualTimeline()})),this.onAnimationGroupPlayObservable.notifyObservers(this),this}pause(){if(!this._isStarted)return this;this._updateVirtualFrame(),this._isPaused=!0;for(let e=0;e<this._animatables.length;e++)this._animatables[e].pause();return this.onAnimationGroupPauseObservable.notifyObservers(this),this}play(e){return this.isStarted&&this._animatables.length&&!this._shouldStart?(e!==void 0&&(this.loopAnimation=e),this.restart()):(this.stop(),this.start(e,this._speedRatio)),this}reset(){if(!this._isStarted)return this.play(),this.goToFrame(0),this.stop(!0),this;for(let e=0;e<this._animatables.length;e++)this._animatables[e].reset();return this._virtualFrame=this._usesVirtualSampling?this._virtualFrameInitial:this._animatables[0]?.fromFrame??0,this._virtualFrameStart=this._virtualFrame,this._virtualFrameStartTime=this._scene._animationTime,this._usesVirtualSampling&&(this._retainedCurrentFrame=this._mapVirtualFrame(this._virtualFrame),this._goToFrameWithMask(this._retainedCurrentFrame)),this}restart(){if(!this._isStarted)return this;for(let e=0;e<this._animatables.length;e++)this._animatables[e].restart();return this.syncWithMask(),this._virtualFrameStart=this._virtualFrame,this._virtualFrameStartTime=this._scene._animationTime,this._isPaused=!1,this.onAnimationGroupPlayObservable.notifyObservers(this),this}stop(e=!1){if(!this._isStarted)return this;this._animatables[0]&&(this._retainedCurrentFrame=this._animatables[0].masterFrame),this._updateVirtualFrame(),this._removeVirtualSamplingObserver(),this._isStopping=!0;const t=this._animatables.slice();for(let s=0;s<t.length;s++)t[s].stop(void 0,void 0,!0,e);let i=0;for(let s=0;s<this._scene._activeAnimatables.length;s++){const n=this._scene._activeAnimatables[s];n._runtimeAnimations.length>0?this._scene._activeAnimatables[i++]=n:e&&this._checkAnimationGroupEnded(n,e)}return this._scene._activeAnimatables.length=i,this._isStarted=!1,this._isStopping=!1,this._usesVirtualSampling=!1,this}setWeightForAllAnimatables(e){for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];i.weight=e}return this}syncAllAnimationsWith(e){for(let t=0;t<this._animatables.length;t++)this._animatables[t].syncWith(e);return this}goToFrame(e,t=!1){if(!this._isStarted)return this;for(let i=0;i<this._animatables.length;i++)this._animatables[i].goToFrame(e,t);return this}getCurrentFrame(){return this.animatables[0]?.masterFrame||0}getRetainedCurrentFrame(){return this.animatables[0]&&(this._retainedCurrentFrame=this.animatables[0].masterFrame),this._retainedCurrentFrame}getVirtualCurrentFrame(){return this._updateVirtualFrame(),this._virtualFrame}isVirtualFrameReached(e){const t=this.getVirtualCurrentFrame();return this._virtualFrameDirection>0?t>=e:t<=e}isValidVirtualStopFrame(e){return this._virtualFrameDirection>0?e>=this._virtualFrameInitial&&e<this._virtualFrameEnd:e<=this._virtualFrameInitial&&e>this._virtualFrameEnd}setVirtualCurrentFrame(e){this._virtualFrame=e,this._virtualFrameStart=e,this._virtualFrameStartTime=this._scene._animationTime,this._retainedCurrentFrame=this._mapVirtualFrame(e),this._goToFrameWithMask(this._retainedCurrentFrame)}_updateVirtualFrame(){if(!this._isStarted||this._isPaused)return;const e=(this._scene._animationTime-this._virtualFrameStartTime)/1e3;this._virtualFrame=this._virtualFrameStart+e*this._virtualFrameRate*this._speedRatio*this._virtualFrameDirection}_sampleVirtualTimeline(){if(this._updateVirtualFrame(),!this._loopAnimation&&Number.isFinite(this._virtualFrameEnd)&&(this._virtualFrameDirection>0?this._virtualFrame>=this._virtualFrameEnd:this._virtualFrame<=this._virtualFrameEnd)){this.setVirtualCurrentFrame(this._virtualFrameEnd),this._removeVirtualSamplingObserver(),this.stop();return}this._retainedCurrentFrame=this._mapVirtualFrame(this._virtualFrame),this._goToFrameWithMask(this._retainedCurrentFrame)}_goToFrameWithMask(e){for(let t=0;t<this._animatables.length;t++){const i=this._animatables[t];this._isTargetRetainedByMask(i.target)&&i.goToFrame(e)}}_isTargetRetainedByMask(e){return!this._mask||this._mask.disabled||this._mask.retainsTarget(e.name)}_removeVirtualSamplingObserver(){this._virtualSamplingObserver&&(this._scene.onAfterAnimationsObservable.remove(this._virtualSamplingObserver),this._virtualSamplingObserver=null)}_mapVirtualFrame(e){const t=this._to;if(t===0)return 0;if(!Number.isFinite(e)||!Number.isFinite(t)||t<0)return e;const i=e>0?Math.ceil((e-t)/t):Math.floor(e/t);return e-i*t}dispose(){if(this.isStarted&&this.stop(),this._targetedAnimations.length=0,this._animatables.length=0,this._scene.removeAnimationGroup(this),this._parentContainer){const e=this._parentContainer.animationGroups.indexOf(this);e>-1&&this._parentContainer.animationGroups.splice(e,1),this._parentContainer=null}this.onAnimationEndObservable.clear(),this.onAnimationGroupEndObservable.clear(),this.onAnimationGroupPauseObservable.clear(),this.onAnimationGroupPlayObservable.clear(),this.onAnimationLoopObservable.clear(),this.onAnimationGroupLoopObservable.clear()}_checkAnimationGroupEnded(e,t=!1){this._updateVirtualFrame(),!t&&!this._isStopping&&(this._retainedCurrentFrame=e.masterFrame);const i=this._animatables.indexOf(e);i>-1&&this._animatables.splice(i,1),this._animatables.length===this._targetedAnimations.length-this._numActiveAnimatables&&(!t&&!this._isStopping&&Number.isFinite(this._virtualFrameEnd)&&(this._virtualFrame=this._virtualFrameEnd,this._retainedCurrentFrame=this._mapVirtualFrame(this._virtualFrameEnd)),this._isStarted=!1,t||this.onAnimationGroupEndObservable.notifyObservers(this),this._animatables.length=0)}clone(e,t,i=!1,s=!1){const n=new st(e||this.name,this._scene,this._weight,this._playOrder);n._from=this.from,n._to=this.to,n._speedRatio=this.speedRatio,n._loopAnimation=this.loopAnimation,n._isAdditive=this.isAdditive,n._enableBlending=this.enableBlending,n._blendingSpeed=this.blendingSpeed,n.metadata=this.metadata,n.mask=this.mask;for(const l of this._targetedAnimations)n.addTargetedAnimation(i?l.animation.clone(s):l.animation,t?t(l.target):l.target);return n}serialize(){const e={};e.name=this.name,e.from=this.from,e.to=this.to,e.speedRatio=this.speedRatio,e.loopAnimation=this.loopAnimation,e.isAdditive=this.isAdditive,e.weight=this.weight,e.playOrder=this.playOrder,e.enableBlending=this.enableBlending,e.blendingSpeed=this.blendingSpeed,e.targetedAnimations=[];for(let t=0;t<this.targetedAnimations.length;t++){const i=this.targetedAnimations[t];e.targetedAnimations[t]=i.serialize()}return Re&&Re.HasTags(this)&&(e.tags=Re.GetTags(this)),this.metadata&&(e.metadata=this.metadata),e}getClassName(){return"AnimationGroup"}toString(e){let t="Name: "+this.name;return t+=", type: "+this.getClassName(),e&&(t+=", from: "+this._from,t+=", to: "+this._to,t+=", isStarted: "+this._isStarted,t+=", speedRatio: "+this._speedRatio,t+=", targetedAnimations length: "+this._targetedAnimations.length,t+=", animatables length: "+this._animatables.length),t}}function Sc(a,e=!0,t=!1,i){if(a.length===0)return null;i=i??a[0].weight;let s=Number.MAX_VALUE,n=-Number.MAX_VALUE;if(t)for(const r of a)r.from<s&&(s=r.from),r.to>n&&(n=r.to);const l=new st(a[0].name+"_merged",a[0].getScene(),i);for(const r of a){t&&r.normalize(s,n);for(const o of r.targetedAnimations)l.addTargetedAnimation(o.animation,o.target);e&&r.dispose()}return l}function vc(a,e,t){const i=new st(a.name,e,a.weight,a.playOrder),s=i;for(let n=0;n<a.targetedAnimations.length;n++){const l=a.targetedAnimations[n],r=Bl(l.animation),o=t?t(l):l.animation.property==="influence"?e.getMorphTargetById(l.targetId):e.getNodeById(l.targetId);o&&i.addTargetedAnimation(r,o)}return Re&&Re.AddTagsTo(i,a.tags),a.from!==null&&a.to!==null&&i.normalize(a.from,a.to),a.speedRatio!==void 0&&(s._speedRatio=a.speedRatio),a.loopAnimation!==void 0&&(s._loopAnimation=a.loopAnimation),a.isAdditive!==void 0&&(s._isAdditive=a.isAdditive),a.weight!==void 0&&(s._weight=a.weight),a.playOrder!==void 0&&(s._playOrder=a.playOrder),a.enableBlending!==void 0&&(s._enableBlending=a.enableBlending),a.blendingSpeed!==void 0&&(s._blendingSpeed=a.blendingSpeed),a.metadata!==void 0&&(i.metadata=a.metadata),i}function Rc(a,e,t,i=!1,s){let n;typeof e=="object"?n=e:n={referenceFrame:e,range:t,cloneOriginalAnimationGroup:i,clonedAnimationName:s};let l=a;n.cloneOriginalAnimationGroup&&(l=a.clone(n.clonedAnimationGroupName||l.name));const r=l.targetedAnimations;for(let o=0;o<r.length;o++){const c=r[o];c.animation=Fl(c.animation,n)}if(l.isAdditive=!0,n.clipKeys){let o=Number.MAX_VALUE,c=-Number.MAX_VALUE;const f=l.targetedAnimations;for(let d=0;d<f.length;d++){const E=f[d].animation.getKeys();o>E[0].frame&&(o=E[0].frame),c<E[E.length-1].frame&&(c=E[E.length-1].frame)}const u=l;u._from=o,u._to=c}return l}function Cc(a,e,t,i,s){const n=a.clone(i||a.name);return Ss(n,e,t,s)}function Ss(a,e,t,i){return os(a,e,t,i,!1)}function xc(a,e,t,i,s){const n=a.clone(i||a.name);return vs(n,e,t,s)}function vs(a,e,t,i){return os(a,e,t,i,!0)}function os(a,e,t,i,s=!1){let n=Number.MAX_VALUE,l=-Number.MAX_VALUE;const r=a.targetedAnimations;for(let c=0;c<r.length;c++){const f=r[c],u=i?f.animation:f.animation.clone();s&&(u.createKeyForFrame(e),u.createKeyForFrame(t));const d=u.getKeys(),_=[];let g=Number.MAX_VALUE;for(let E=0;E<d.length;E++){const m=d[E];if(!s&&E>=e&&E<=t||s&&m.frame>=e&&m.frame<=t){const S={frame:m.frame,value:m.value.clone?m.value.clone():m.value,inTangent:m.inTangent,outTangent:m.outTangent,interpolation:m.interpolation,lockedTangent:m.lockedTangent};g===Number.MAX_VALUE&&(g=S.frame),S.frame-=g,_.push(S)}}if(_.length===0){r.splice(c,1),c--;continue}n>_[0].frame&&(n=_[0].frame),l<_[_.length-1].frame&&(l=_[_.length-1].frame),u.setKeys(_,!0),f.animation=u}const o=a;return o._from=n,o._to=l,a}let Mc=!1;function Wd(){Mc||(Mc=!0,st.MergeAnimationGroups=Sc,st.Parse=vc,st.MakeAnimationAdditive=Rc,st.ClipKeys=Cc,st.ClipKeysInPlace=Ss,st.ClipFrames=xc,st.ClipFramesInPlace=vs,st.ClipInPlace=os)}var zd=Object.freeze({__proto__:null,AnimationGroup:st,AnimationGroupClipFrames:xc,AnimationGroupClipFramesInPlace:vs,AnimationGroupClipInPlace:os,AnimationGroupClipKeys:Cc,AnimationGroupClipKeysInPlace:Ss,AnimationGroupMakeAnimationAdditive:Rc,AnimationGroupMergeAnimationGroups:Sc,AnimationGroupParse:vc,RegisterAnimationGroup:Wd,TargetedAnimation:Ic});function Rs(a,e,t,i){return G.FromArray(e,t).scaleInPlace(i)}function bc(a,e,t,i){return he.FromArray(e,t).scaleInPlace(i)}function Dc(a,e,t,i){const s=new Array(a._numMorphTargets);for(let n=0;n<s.length;n++)s[n]=e[t++]*i;return s}class Cs{constructor(e,t,i,s){this.type=e,this.name=t,this.getValue=i,this.getStride=s}_buildAnimation(e,t,i){const s=new V(e,this.name,t,this.type);return s.setKeys(i,!0),s}}class ls extends Cs{buildAnimations(e,t,i,s){const n=[];return n.push({babylonAnimatable:e._babylonTransformNode,babylonAnimation:this._buildAnimation(t,i,s)}),n}}class Nc extends Cs{buildAnimations(e,t,i,s){const n=[];if(e._numMorphTargets)for(let l=0;l<e._numMorphTargets;l++){const r=new V(`${t}_${l}`,this.name,i,this.type);if(r.setKeys(s.map(o=>({frame:o.frame,inTangent:o.inTangent?o.inTangent[l]:void 0,value:o.value[l],outTangent:o.outTangent?o.outTangent[l]:void 0,interpolation:o.interpolation})),!0),e._primitiveBabylonMeshes){for(const o of e._primitiveBabylonMeshes)if(o.morphTargetManager){const c=o.morphTargetManager.getTarget(l),f=r.clone();c.animations.push(f),n.push({babylonAnimatable:c,babylonAnimation:f})}}}return n}}let yc=!1;function Yd(){yc||(yc=!0,as("/nodes/{}/translation",[new ls(V.ANIMATIONTYPE_VECTOR3,"position",Rs,()=>3)]),as("/nodes/{}/rotation",[new ls(V.ANIMATIONTYPE_QUATERNION,"rotationQuaternion",bc,()=>4)]),as("/nodes/{}/scale",[new ls(V.ANIMATIONTYPE_VECTOR3,"scaling",Rs,()=>3)]),as("/nodes/{}/weights",[new Nc(V.ANIMATIONTYPE_FLOAT,"influence",Dc,a=>a._numMorphTargets)]))}var Kd=Object.freeze({__proto__:null,AnimationPropertyInfo:Cs,RegisterGLTFLoaderAnimation:Yd,TransformNodeAnimationPropertyInfo:ls,WeightAnimationPropertyInfo:Nc,getQuaternion:bc,getVector3:Rs,getWeights:Dc});const Qd="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAgAElEQVR42u29yY5tWXIlZnbuiSaTbZFUkZRKrCKhElASQA0EoQABgn6hJvoXzfUP+gP9hWb6Bg00IgRoQJaKqUxmZmTEe8/v0uB2u7Fm2T7HIyIrnz88uPvt3f2a2WrMbOvf/u3PvvzP/sUf/N6//i8vf/lv/3v5H//d//Sb//Uq/5u8yf8hV/m/5Cp/L1f5hVzlG7nKJ7mKyJuIXN/hPwqXI/g++zq6rPI5u8z+WqfLre+zy7PrVv9L8brsMiGvk8XLmM/sdfHXal4e3ad6GXPdyu2ij8u/+uv/5cuf/OSLfdtEfvUr+dnf/d0X//t3H/7bf/hP//N/928h/0Yg/4VA/kogfyGQP5Wr/IFAvhbIlwK5CGQTPP+9z5uPeePJSW+yo2+s/GtN30Rnv1E+f5zxof9R/lSXv/nr//mrr3+i+5dfyX7ZZQP07Tffys//8R/l/9TtX7790T/7r/8G8pdy+/8XAvnnAvkzgfwzgfyxQP5AIL8vkJ8K5KsmMVzu1U7p5PA5AXxOAJ8TwPf7sX/51ZeXfcemqnp9w/W77/S7X/6T/vzf/7383RWCX3/z05/9i3/13/0PX//eX/2FyP8tIv+PiPy9iPy/IvIzEfm5iPxCRH4lIt/c/393//9BRD6KyKf7f488fP74/PH544dJAF9cLl98IZfLBZtuqterXr/7Dt9982v95S9+Lv+gF/3i7Spv/8lf/vnf/vGf/dF/JfKnIvLnIvLvReQ/NEngn0TklyLy6/v/34jIt00iGJOBlxAsdvv54/PH5493SQCXy9t2ueh2ueimKorrFbjq9eNH+fDtb+TXv/ol/vHyhX4Fxfbx7euPf/Lnf/PfiPyeiPyhiPxxkwB+fk8AvxzQgJcIrGTwFsiAEXH4/PH54/PHUgLY7whgu2C7bLqpQgHB2xvePn6SDx8+6G9+84384vKF/IPu8iVU9Y/+7C/+jWxffiHytYj8VER+X0T+oEEBvxqQwCMJeIngo5EI3goIwVMIPn98/vj8ESaAbbtu2ybbvl8u2ybbdtluSECA65u8ffqIDx8+6G++/VZ/efkV/sO261dQXP7wT/7kX8vl8qXIFyLylbySwe/dE0CLAr65B/9vGn0gQwRMMqgmhM/J4fPH548eAezbZd/lsm3YtssNAYiqiogAAkCvb5/k46cP8u2HD/rrb7+R/2/b9Wu9yJe//8d/9Ney6S5yEZFdRL68/38khG/uKOCnAwoYkcCoEXwkEgGDDq7CeQfyOTl8/vhd1QCum26ybZtu2yabbrKpQvXue1yvuF6v+vbpTT5+/CDffviAX1++1V9sO77WXb/66R/+4V/dgkbllQi+aBLBV/dE8LWRALwkYCWCNyMZXElkwLTMeMkga/P4/PH547ccAVwuctkvdxSw6bbdtYDbTfSZBN7e8PHTR/3u4wf55vKd/nL7DX6mu3791U9//5+/gkNFZGuSgZUQvnKowKgLWLTAQgRtEniTuEfwaELw0MJvf3LQzynud+53uG+X6y3gN9kul+2y6XVT1U27JCDAFVc8ksAn/e7jR/nN5YP+avtWfq6Xy9f7Vz/9w1dgRYngiyYhfNkkgzYBWHTg44AEMmqQUYQKOmDaiCIa8TmsfmzB+DnZDQjgcpGLbti2y3bZHjRAdRMVvb/dcYU8kcDbPQlsH/CrbddfbF98+RPZfvLFnAQeieCRDC5DMvju/vmD4JkEvjRQgKULeGggowdHkAHTYxihg89vu88I5UeGAPSOAFTlrgPopiqbKPSmCKreUoAAkCcSePukHz590m8vH+WbD9/JP335k6/+tA86KxFchv8jMvhiogE4JQm8XhfKqOAqx5qRPyeGzx8/cgSwbXcUoLJtim27C4Oi93+4v6VxQwKAvl2v+Hj9pB8+fZJvt4/yzfbF9lPdv/wJnsE2BogmyeCRED40tGFvksIXiSbgiYSRRpDNDZ6BDI6ghM+J4fPHeyKAO+zX7cb9t4tedMMNAQju5V+f1uAtBSiu1zsduMrHy5t8ePsk3376KN98sX/xE5FPAnm7/782o0DiUINXMkCXCB7/P94/e87AWUmARQWVvgMuKej9t1RLBp+Tw+ePgwngsutFFdu26WXbbl+rSvdfbnqAiuA23QcBgCugV1zl7e1NPm5v+LC96XfbJ/1W9y++fgXjA3bDYXV+MuhRwSPwL3JLMFYC+HS/LU8HYrGwIhwyNOF12SvgM4SgztdifP85MXz+KGsA2C6X7aJ6bXSAOwrY5OYIqGy3d5uq4P5GhABXuV6veLvRAf10fZMPb2/y3b7vX7+g+9v98/WOBq7GG7RNAlYy+Dgkhhb+Xxp0sE8IAC4SGAP/TbgVJK/PoJPBnAiwPKxsXfbbnRg+i3s/JAK4Q/4b9NfLtomBAqCickMBjy7BuywAUVyv8na94tMjCVzf9KNcLl/0SeA6oAEYb1i9g+FtSALb/bKL8/+t+wxXFMyswqiHoK4ToIgKqslgpg1qUC0QoYbvJZg/B/q5v4szHmPX7YEAsD0CX25OwEUVm9xag1+agKg+nxQArnKjAtDr9U0+Xd/k4/UqH7bL5YsewrcBBiMJZPRAp6TwQgWfjM9vgRbgUYGL8AvLWH2gqhesCokeUmCSwPsnhs8fP2YNYMO2XeSmAWxy2VQaXeDmDIhApf33rD4PTUCuV+DtCn27XuXT5ir8VmCJ2G5BpBM8/r/dEcJb8/0lEQMtJHA5TAlqNuLRhJChhEpSqFabH3di+G1AGj+W1/dyAR4IYJNNnuLf6+tWC9CHHiAtFhAIFLjK2/Uqn65X+SS67aK+3QeTDoy/IG2ogQ7fb/dAtz5vBgrYGqrwNtCHsVfgIvwK07OTQBURVNCBFpKCOjqCHn5L/67TgTN+fpySAC56nwSUi256kXsSuFGAVyLoUIDo8/Pz7fdoErr/v17lk162HbgHvFpIYDfoAJJfW4sGPjkU4VNAF8ZEcLmLhdc7kljdY1y1Dq9yLiI4IiRqcLujb138KIPn80ejATwRwIbtBvn1cqv+2J78/5EI5N4cJA8qIPcmwRsKAHDF9WYP6mV7VmrgLuTpxYTcMEW0LAmoQxFsuvAI8tv/a/C5fV2ZMMiKg++FCM7RDPRu8ebWY7VG6VJi+Bzk35MI2LsAckMAgwvQ0gC5DQjd3ABg2HQLAPpEAlZ1Bu7VV7MGHDFRAbo3VKsTbAY9sPWC/uvx86gBbDK3D1eEQS8pbAeSgSwmhepnJb6uBv/o/PzHLzxWA/X7TH77De5j6AGQi6o0CUGfCOD2X7cXAlCFQABtEsGLDtxuOyQB2UTQBKZe5GUPXgkUYCUAbZJRhBDeuq8xBf+bgwbehDm+BFQi2IJksOocvA8ysIMfxluVcRsY/eB3JzH8GFDAXQO48X/dcIf9jyDHptIigDsFkEe066tBSETQUYF7ElDdYEBytN4+rk9UcBPfrKaZqFHWcw3i4J8/X4ev2//bSXqAhwTay6OEIPLD2Ipt8OtAGzxkwLw9WVFRjTc/qC6H3+YK/b1oAA0KuOizHfieCLaHHiAb5NYTIC9EMEbZrVEQt1xwhVy1UfBh8PUOquMizwaap3tQXfY5B//tea/NZdfhsvbz+PURQTDSGWB87VX/7WSd4KxjUqrIgE0IUkoKGnhIvwvawpGf6eECXJ7tv4qbA7DJgwpsKthEmmYgfaAAffYF3HLxo0vwNjJ0SwRWMG4db4eh1gPNm18vQ+us/0eGmxDemu/fnM/X4evq/8342ksGHgLY5LyT/zg0wM8lcMjgGFXwqIOVFJBQw99eCvF9oZL9Mfl3QwAvIXDsBRC9R+fz8x0FPBLB0xJEpwUobrfAkARgIAF41h3wQgP6QAmX5E/7eI43IxGwwf/moIkRyWRJQIPgt9CA9b39nzt4bYUWjAlCjWDPgv8IEjgLJfzuaAsrv9VdVG4OwOXW/fdoA35qAdL0BDwvf6AAUVHd8LIEu94A3K+Q+2YxaB84MOH62P//qoo38fCRDERE2zf0JfmDa+MieElAjcDPKz+mRKCOtdgGtXaBjgNJ4H2owSpNeAW/rRH4CaHSpMwnBYYycjgSJwfie9CR6mPu20Uv8kABF206AvXlBMiIBPSlB9wjBW1fwEuSb94296VCqgMaGCt/G1BbExi3IG+r3a3J6P48Gv/J0YmEYoiGY7V/SxwFCwGoE/xa0AJ0CEiV9QPCJb1OJ5F1VTjEY2/MO9AEJvj1BJTQpqLfTlGwjABuzT962e4IoKnyrdh3+/6mzDVJ4PHOxj0JqGKoy20+wBMN6D1gLWi9NQHfVP5MEEPzjGYy8BMAOnTAJgEr8HUIejRo5xrA5xkR5AngmiSHs+zDDAmMgWzTg55GSJEmHE8IvWPAoYTfhWak/Wn/bQ0CGLSAjv83SUEfKp5q24LXuQICpzrjrgWoza8xVE00CQCORdhMJuTUT/rjuls0gO4Iby8BIEgK6gS7BsGuTtDrScH/fR68biUHNVGBnxjeNyHEvQe/ve3LZQqgG3rof6cEclsNflG9J4KtaQ8WHcVBHS1BtHE4QP9OBMS98mpbKTeDW7dJwRsnHpMBTFJpV4I+b0kY/NqInVFSyBLANbnMSgBM8F+Fqfxq/h657/Up+GaBnwV9hRqc9bZ/vA6vu+T9E8KPJWns94UfTeCj2QXwCHS9dNL8Xf3Ho/rfewSeFODGDV69AU0y6NFAE1DP3qK++rdB7/1HRxf86gT376zOr99T/h/ioBiXWQkgQgVeIrCC/WomhDmQK+hASI2ARQZKooHMLdCJwGEBBXC3+uERwg+VOHZ9ioAt9H80AI06wGgJ3nQA3BoCut6AhxYwgcPOFnxuFnrphk+NIKIGrWPQtgz3b0i7Y6D5rs1GKqTop0nQX52vmQC4BkjA+r4a7Kx9WLENGeegkhSETBCrNXIMdi/444Rw1n6E96ry7OPuj8UfLxtQ78NA2iSBbg7gIiIbdDLsb5agPhLC3RkYKv8NDbS2YGsatNRAG2oQwf9ZIOydgy1MAzBkAw8UwEEIDzSAqdPQ6za0PkeJAMH3Z0wXniUSZoHvBXU2mcjQgv56TedIKglCpIoQfgwCIjOytd8WgN0bfxoR8Fn9Gx0Aj5Zgq0lIZbsH/ibSJoFnS+C98g9ooHEELI3gliy25yONIiE6pb0NfBlyNEYyENoodkKwgl6I6s8kARgJ4ZoEfuYWHLEJa0LhSBXm7kImGeSfVdoJ1DO2G7WXsehAptupSOoyrCSF904k+6vt98X/ZcM98Hsd4JYIXhQAIg3/f9AAUYhsLQKAtkHVBnzjCKhOoYl2ym+iBtvzDzQ2DLXJ4PUmbJHAVnBQX4jkxfvHhNDqAdHXGQJgv0aSDGItgOseHIU+K9hXnIJzkoGlEKzNHagTdJ6VWEUH4iCKH4fd2AwDPaYBm4Wgng4gQ9V/CoGiuNmD04AQtNGMGzSAAQ2I2pzfogY9LRh7BrbOh4+D30sAencljFu2CUFrwY8UAWRfWwGvVOVfbx2uIILM0pwDv082dUTw8hYs8L+uIWiHGpWgClnAa1lMPJogovvvbePPs/q3Xr++kgCsfgB5oQF9WYKPJqEn6G+OE3i5AqouF59FQOmahQC8rlPLj38kg1c2f30vw+XaoIX24/pMGIgSBoZqoH3wo0sIIGlA9PWcCPrAtpPB8eBf6x1o6cHra+2+tpIFP4PgBfxZtZUJfo4qxELT948D9ucK8Mt9+ccjIQw6QJcEbrD/1g340ATuDgDkFfx6twSf1f9xvuBECYxq/7ythQQGm+5JDx6Brw4CkMGT3wgscCUoQ4sU2t6DR2ciBjTgtcpenQoZVX9NuL4Owc+dVaDursYVkVALX+shjSBKBuvCYDUZjE5BdNkxdHAUBexyHwB6NP7Iyw7sxUDViwge1t+mz8B/LAvVx/c3PeBBCToB8IUGOgqA3iV4yUg6UAOxaUFHDx6CYS8SorMOue0CCJGAf5YfRhoAI+A1CvwxqNkAY5yAIx2EQmkFfeWOXi+nEdSQQA0ZHMEItiagJArQxDXIrj8nCfQi4HZPAttrIahso9oPQ/2/JwV5JQU8zw+7I4D7/sBn4EO6rjw0FR+i3Z9fHtahzsFvJgM0X+tmVH5vaYiNDGAigewAz+gyNLThnjCURQFR1b9d3lZvnVqmj9mEPDKIUIC4KCCjBXywS4N+otp/Hk3QVthOkwEKlV9PQwXjT7s/zwF4Qf9toAAzFdjuaEB6S7D1//U5FIQu2MevO0rQQH8ZmoXE6B/IkgE60XCjVoq8gt2iCG0S8L5GdxkM1cGsfsCMArSCAnrr7dzAZxCEEpepvB8tqHJ/q+bmJGGts/AcAXFOMMeTwC7Pw0B6CtCtA2vWgonqBQJFSwH0JQK29OB2kvgj2HHXAoyeAIsCQO0kMNECAhFMqCBf8mElAkyBbX1tJQP2RJ/ha0gpAfS9l+/5n00CkrQpq0MZbOdAuxmMvHswog62jZj7BnYQe19b14kxNq2D/ehX/p68HEcF+x3yP7z/V/A/q/5DA3i5A/dzA5pdgbKp3v3/wQF4Bb70WkCTHGRAA6+KL0bFl6FJaFw0ImZwm6igSwbbwPn9RMBWf3sN2JgA/BVh/Rg0kQBgePf6HglAHLFQwqQQOwDjbdVxNZjR4iM6Qa3WxwvNxh0JFb3g/WzFQQS8b/ttKcDWoABtUMAd8j9hf0MB2uDXhzX4CHj03L9DBU3Qjz0C0l4mLSLQPicOOwZoVCB6P6dA7nDbGkVuxcNr8PU2JQO4wX5trEqmccZaHU4q8oCDFOpzAnOwqyMIMktNNNAHouDGxO37DgArQZzlmp/14W1QlqHTMaIIx7SCx0+5yza7AKJ3IXBrNAHVDcMZAU/BT/vgv/ULPOA+XiLggAREDF2g0ci6xNDRglegd7P7TWWH5oJfayliEg7bScQRBVgI4Ookg/F6rvpLWP29swREqA3CaG8/FpKqS8DTAV4TiBqIqtxfzaQRLys5I0XEFIFrPbZRQb+16Fgi2LvJv8EFUPW1gGfQv1T/F/d/HBnccP7rAwnIIyHI4ArgWeGbU4eHy6Tx/EeTZIb5bo/BsMBjmjBE08f/RB0PHYBd9eVRAGY7cHRwiBf8WeCPHY1bgBTa9xKTELzEkQX9CPtl0gJiqsAmCT7I8xbjivh3JGFI+D2nBcSJQJ8agDX+O9iBL7UfG4bzAkcaICrbtYHz1ycSmGmAjJfL3CMgT3tQpmrfB7gxSzC1DnvdhQMieG47u75+kTouKNkM8c/+vq/Q7ZYjO/hhVvRq8F/9gGfhP8aqE9EIdR6LTwJ1h0BItyDqB8iFwuNqASscRnYioxOg9ApvnYA35f8e9Ohbfe8J4rknoFkO0lmA2gmAG0YK0DkB4ieEjiLoMD8wBzom27ANZkzIoU8EMHk/uo1mzeVoEoRWKn8L/62EYAX/lsB7D/LXg74uAMr9oGivJ0CNJCGD6i9DhZdQF+gtOp4S+NODRzsDVbhdgv4BqTMNyIL9SCKwL9/FGPp5oQKxIf8A/UX6r231H7YIqLML0Ae2GtrADOvRQH5b/MPE9dt9BGLNG8jVTAQvIaK5TtvvvWQgDvyXIClUA78S9Nfg7VtIBlO7cbsEYkQDMot+ygQ7QwmOawTHnAM2XUSnJvPIYRYMmYPS+sv3J+cfP3d04JYIXsF/EwMbBKB9Q9AY+BiSwFj9mzrSXmcJhFPVHySTbgHJCPvRQ/z7G/SVUETsg0ZF+i3CRoCjhf7y1A9mOiDD7TwdwEoEXjLwAv+avLE2B7Jnb+OqDpBoAchoQJskxKnss0vu7Q2YhcDv4ySeLOg9GsCKiUIihP7yfW7zbTsBh0TQfN0iAWn9f72Z56/Ax9P7j5OAH/Qvv3/QxKfk0DgDuP+R3USg3bzBC7bO/QT9Eeh9QvDPG7glBQzJwK740lAFFgFk8P88CqDGAa223YckWYhr+c0BPdwetl2ocnsfzePAWcVnnAIp6gDVhDLyfV4nqFEDPxHsbWD3k4BDkN+pARqKMLYBPzYEvxp9xmCHQQdgWH/9EtH2TIFpu3AH/cdGydv1j0TQbRrq+D/mLcX3ZACZ15bF378CG0My6Kq/zoGOQwhASDFwFbxyNGBuSxbCEhQ/uEPe/6gAERWQObCVVfjPpQX+rexxYhYFxIkgpgX7Y/vPs+Pvxf9vwt8kAs7i32t3QCP+3SPaTwIytQXP38u0PESm+YER+o9B3vr8mETAUfDrEkPI80ck0FZ0dXh9U+HRbhey0cAc2H7A4y4egoD6y8JfkBiigLdFP8v2W00E8deT2IeAKujZ/QAVKpAtKI20gLWksHedfgPcb+0+NEHefd9vB9rayi8h7J91gBbaw20MsnWAF5xHkyDUCOoXp+yrOwwxcKj0aL6fFppaaKDv6OpHR5sgx5BAlK/+fYhuP1D196o8e7lFBaKqv5YIMnFQpd0FGVR35RJCnCDaABaXBtgbiSwtICMtalKC+1JQ6bx/PLcDPQL91QFodQNKpwOgF/9eqcBxBBqRcKAAVk+ArQOMx1RYGgB6naDhlK+uQQwJYx4meQbxtNnYQwMjt/d4f3M9ZE4UOld1LAh99fbfzOxiEkKFCkTJIUIMUeVnJ/9sDt8/e1NEJOi9oVHDGYhgnSLss9DX2IAqw1zALUncKcDr0FB5NP+0cBQNrEezDiyiADPkt9qGpwoPdL0AGPx/NOKeyf3b9WJNdfcFv6bKd2cLMJVfJ6Y3B6wB9WFUfWWEwKMfGiQL+3bz9XGQz2EHKhF41GCtZyDi/gUCsNhYoAr3UNJ58YidHKqnMb/6AB5J4N73/4L+t7mAkeeP3P+1LNSB/l0SkMEd8DcEuUlguEw6t2AU/PCE/q++Akw6QFf1u6SBrj1ZnnhG50AfkoGIdf7gJv1KcSfgzWWkQ9U33Z3tHXYASKJ9e/YhU90rvD+q9Ej69/wxYJVs506Eg/r3DkMDzEdDBRGgcZay49XihLA30P+l8N+hf1f57/0AoxbQbwYaan/rBMirE9Dk+sBzTkC8JNDEUlv5McB8PP19Y01Gayep+hC/2zvQ/2HGLAurowsNGlA1cnqGGzeH5weiYLZm7h3QQC4O2tXdhvMMk1ZS5ebpgI8eMrPvPGkwaxayk8Yc6PMOBPEdC1XZ+2UfbfOPtxLMQQAG9BcZFoF0gp/RKjxe7+oAw9T7ZPWhgedodgz0gf5KBtrtIZhQAZpAV1Bi36w6t98qVfH7hqGI318lLCjLCUFlxRHwqYEH9a2qb4XjWvDT7kBwfbZA5P0+PNuRuW1yf4yNQH3zzwv6b70QOJ0G9OT/dhoYRUGT15uQH/71MjQLtQlxfDuiCXrtM+SkA+icQdH6sU/xz7Ze7FlubV4TpoTQ2osdpaEjtqADmEU7OkBEFoLeC3IWFFeswJXKXzkboNL+wzcFHU8hTGKIboO7CLi1/P+5F+gydQhuvRbwEgxvtACmANikhLTbj0gCYk8KdlYgmj+4Ymaod7TwahwadICuX0Cm2fE5iNHPK0x/CDV66Kyg1MnqjNFBnhBoLQCgUULfaVe5nq/6EQWY67bXCszUb+7232fVPz51iGB12owK9peyP1T4raMFF/OEYJP792mgXYfZ04GHMAhBkCSmSj+dKqRPgVFGHbpLEGMiGFeQWfSgrY52VxaeDUPSNJI0P7NoisG729HHl78z6hxfs9rV3m4JjgM/lsui2qmThjCfDFSb+I9vwUqG5wwL55U7C+6ot8B+7N2o6r3q37T9trfpjgmTvv7PSQATLLeRAOZhIJHBQfDQQJPBdUwEbVW3+L08EcEE/9G4ANrCeWcnPKRHDupbNynMx5AA9IRYLmrc/YLSiD5EaEBS/s/TgnU9ILcH19n+CpHwegLejx7Mn/d25fdN+e9U/1vgb7bqf08MOtf8EXxaoh+GY8L6gDfhvs4i6HQ7seYI2sv1GchdMsBIG3xlvxcCRzdgCPTn+6q/TW00VE8Q9FaFv+R2VlOM1vm/hhjhDCdgNflVKME5B47I9xT8z0YgPAJ8myb/LqHy36j/Mwqw9AALxuO1JVjiuQAYLcFzIhiEPe05fk8tRjGw7yWQbsfuLAT2VqOId1osnr0F49VM8INACPHDoBz4B5mqqSnUgyh3ArjXxfQH5BbgUS8gP7aU+w0zHD9GGD0CGHf+P1p/DeivlhU4BbxR9a2kYFR58YaDZCUR2P0DMmgED2eg77puegy6PgDphEB0CwlG/i9d+/Hs34pBEQrBn0W51mqGnJAk3ACCHeiqkQ1XFQA5AlKH7Lk8yJKWY3/nym14h2C3JvxeMwD9ZVMz0BPMi1n1RbKl1cYhIVblF3G0ATsRiCMUvoK9//OgcwYMoe+ZKOLlC6/Xk50br9NFz9fanqA8UIYSpCwlBO4kHc4WLLBfBHVaKwKgLQjmP4Un61Vq+3s7Bsyi0WztmLjJwJwFeE0I2vD/1Q6MVwefxfUf32skCPbCnxQqf+QMPEUDHZ7vGeyj020JgkPXXwsldA7SYR1RE3h94NvNtugswcgxXEkIcBPCGZ1rmrgDC0A4K88nm2fn/eTnpQtWyZfybRoK8Dro4zYDIMGsf7saTBzvX0SMbkAD6o9CYbsfMK38cJKD9l2FJt9/VGs0h5Gib33pxMKWNsigFUh3G2un+/N1WUglI/EEx8fq27vUNnwsiOoKecL7kQS8VnWAGCFUgn6dBtQhv40CmIYggwK0uwDHRGAuBXVdfwzHUjZzATLMAoyJ4FmBhzaWBlrHld9CCWpPHRqofBqMReMGTJ78q9rDes1Tv7/0m0v0AFHXNR6P6g30SHivin7V1BOhh3iWPwvps/yE836L2XiwnUT8x2iHgfqhnwn667QHEE8oLQjEvtEW7GYBZDrDVkwNIO4G5GiBDf9fGoFM6n+vbEtzXwP6u9AduaWnGYSLAlVdl/AU+ikrSeEIKgwdaZ4AACAASURBVKj4/wtgHcHtdO2nWKcBkPfxcvnNQvsj2Me9f02r76T8q0IBn9OLKfz1HX8yVXQYGoAB/2UeBQ5/5kCL6+H/OGGoRnLSwdd3oH8r7KkGTbgIxEwVWvnF8KOpHnyzfF9Jod5Px+IF1h8owyitDw/XEgRb5bPqbt1uvn7qBIQ16vtS/u+DP3cR7CH0WWJgd5mTJKYgNzoGjQrfvu99NDBC+bnyW1x/qhTatv2OaMKgJWPvv5kwnMgxHYGFRtJW8VMl3uP+MgoqSZyWFKr7+KIDw1d6+IiOgZI4+d5iYL3imzbgyO+tph9t2oSBxOM3ugHtPoFZ1LM0hF4kXNEBssvVgPdjdXZWK7uKvyS3q1Xb1WQwtVDqSUggq+Vw3t56JA2cz7PXOwGNW1ecwxPhfe3QEUsDsFaAz8jg0nf+iZMAHNg/XSazDuC18Iq1HBRrOsAQ8NLB+16g614jmuSgs3bROxE55D+WDDQNA4ivdMJ9M1b309UqknaDU8ObV9/PwmMPATvTMAxpABLBzugUtV9bLdhNDQA+7B9tQJ06/7QNDHGSwtgZOCIA47InIoDdROQGtt0U1HI3GaoUnCnC/rzBMQJteN17+VaAzYNA7e+PFqHQUyXPUYB7iQYa5ZFjq1Zqpx8Uqu/XT7+6BWC1Xaj0GlBIwMoHu7UzcI/6/Acb8KIq+hzmGWmAYnADrIpvKP7TZeLaf0LAeQkGgebbq9FToI44p654F47tekKkI0L5PQNZPsDwPBpy/ni+wKMN76Vav4+2cFZFf8+JwAraMt0DFB7beA/u4Zz/a+RXx0M/ct4/jwaNAS8G17eSwmta0Fhx0VRxJkHMivso+onMXr+YwdWKbgioy1jp4x4AzIKg5lEA7wvHEYCRmdx11TAuT6lDLVl4KvXkAET9P4RT8H2u+lg9EPQIpw+/NpJ7RwE8HaDv/Mu4f3OdNkq/EfAiEiOANjEALvcWL9gfFV4NZbgbQc6qPky4Pm35QZxtH1f4j+P/jXuaYPcWwIEH/fmEPBoAO4m4LGxV3txOQqDU+dXgey+UwSzuqP++uImO/u/6ogCb7wTc1n61sL+vZi87rxnrNas+giTg6QLzaUCjIp6JfhwtGI7AjBBB9JjDY4ePYVR6ZPgN4owVv6Q2N5hhVHwNeYrM+w6dN6K1sMHZm/Ce7bHe3dzKr1xw1w4JrSQMZtgnoQHlr18fzunAszD4qurNUg/TDqzx/lfCaO6t4tACMUQ6P6htWjDPC1hCoZ8kpODzJ70MUR9AODcgwyqyPhmE+wfHYB/hvSqt6qeXUShhXH+d9SR8DzrDaZZdpSp/HxqLMQuATgDU/qDPRgOIeT8cvz/h/XC6BtE7ACLOWPE0KIS4UUjmZaJ2grBphiWgT41BUVWZfP3AnEIT6OrfoF122l2rMycBoU5i/OXoUZ4/aglsXwLzHNU++FVF3qikOj5HXm2PBitT1WuvJRAB+6O//W0/PY8vQH5IrAsMs/WuVmAdHBrQgrbOxJShXwRSsu08h8JMBpo0+aDTALwV4tbswgzHrftG/dJKIAQb5h9KCssWIMeto+GYqG12/HWGjx8kzqNJaa0noMWOr2KwW01AMwJoNvhMQda2/RKQP/3ecABM3g9uD6BY68Ntz9+nDOMb5iV+hIE+dP/Zs/wwJhJ9mgBnohBuStABUXjugF3hkXF9ZZJAjefKdHZCc389LoStKvIl7QIEb1d9RyciQgFDI9Cjyccc/23Aam7/PZJBhgDgin5CtQvbCzX8ip9YgIFtOAt+w0owp/hOiCWgEGbVHuYjRigPGR/YOnEoqPDoV5z5YqB3mRq2ox5ICmSSgAP1Ne+XV2NE+/vuFbCTRADxtS70VRBCjgBk2OyDUQiUgfl77b7DwaHm2rAZ7osRSOOUoHgKfNBSLI767+oDYrfwZvqChSpGfj3pFwZFsCJg2jeIQQBUiyI4WgD68ww4qO8khuWkkIuDrxWv2nv+UTBpJYiPd0KemTA8qqFiuUF1jWS3BoG6pADJq751JqBI0wvAVPyMQvjcX1zbELltKK+zBiXRFiRxG+b7q3M9xuLdzR8g0gCGNzSM5gNYfqGO9CBT8OHct6oB3KsSDBisUnwsFuISQaRHxDSv0vptt2oeLHMERfRn/FG/Cx01EpgIQG8LP+/i37PKw53xn6sYCM4/JwSRrCnIeB1ZkLsawDhaPKv/njU3wnZ/dBdGE8+YTHSG8+ofGgIjsC19YnwdM/KAnTSsqj6ig7uGgIPw3nYFzhhIIvriAxFP9CQd4HSlnzgxONIdrE7A8ZDPx9fjib8ifgegNIliRgdx95+E1T7+3nQVNNhEzDgGA3T2rEDLduwtPpuuouPcs8swwXFjdTaMKt+jA5gUAQPcf95KJQxYU0cYxEDvsBSmYuukp7AwnqniC9Afa5z8vboI68ImT0t26CvwBzSggkj447r9IojvCn7U92J/Hw0QSdwZKNNjxPCfSxRqnATkdwpOwh88oc4J8KTSm/wdbZjrc+4iFP8YO0/5JJDCfaijK5xVXevqfg6zGRrQf83chvX4aRfAE//6vv5+6490U4ADdO7QgM/5bcHP/n4OtCQhBEFeDWSvos8DPq8/IwzLzjpa8/U6MMSkBklDm8e0mn3QIY7XG1Om8wzN48y7HwhOK3P0/ZwUQHHv4psbdoVeb9VlAjChBCdtDDpOKTh9ZfcagOYq31RFjN4/gwBYzp8lAwYNwBELhZoxECeZxMlAzWGdCRV0fQWGHo8+8Kx+AAxnCIzowAxy9KvNepWfsfp4RR9kUrD88CPVTuXRybhqqTHcnxEGndsgub1Gdug8yz9fHt3Hpl57x/mfCOC29FOSQ7/noAZR5W3Ob24UMpuPYAYiQrQgk1gnFoUIKr4vKFpV15pHUJO3Y5rfH3UFHU4bGkU+NKJ9f2hJyOMxDBDpjAgwiYqvk5TqNl9EH2Arb6fA3yaA4cBtPWewhkEcIQJBlGzYp6zRmr1v+e3Fv27xpzvyI44NGDkCIi7CGNV9Dw0M8NtHC2vUwHINumCGNG8erxOwtQINsW88Tlwdoc+F85nI559ngEDpt2F/Uu3hiXYrkN/pBFS26hYDAkFgErMK67y9mGBA3L5ore5izf8b3n805MOq/t7XU4WHv1DUF/5gugCSOAIW/59uMwl6CHWAib8bvfxWl9/rBGEMTTwDfG+ezEYG4yk6FvRPuPwE+wvc39IRjENWM+/cm5b0W4Pf4WuKUnw/vD6eDbB1ETs5vl77Dhnm/51g6wPWwQAqxnivgQaeS3gy/u/1H4hpTPrIgHAN0mSgXUX13YP5PMIuQAfBr/f70cdeE+QoCX3i8nFMLcAjInBoAIYqt1LhC1WdtvmSab28AYffaeivCB+ohdYQgfUa/WS4ToMsNLHLc9nnvPZLwn1/EefPVf+U/xvnCVSEQEkEQEnEQJO7S7RvYDxNeNYKrG7DKMhtsQ8cMmhgPKKKj+F7CiHYFR5KIIPxOmg5IVAtu3ACQSPh7CzUQOgAej5CWEkIe3vgxz0ROGO//qYfz/dnLT+ZxDr4QW0eNCJBorCFOVC312Ec2TiY5Bk0cAaQmiA1VH1MOwDHQ0kHdEDDf+2UTWhS4Z8diQMicLx8MLBfverLcP/jQzF0P8EJj5+NGK9RCz755S6F/f1+X/gxeP+Wsedv+vF8/54aSPJYFjIQd624MDz/UDLQnr8HU3ztKHRf8Qeno1vyAQJBaLcMtTV3cvgP56COCqd/QP9xLgBkH4BxO13n4hNUDtACC6G1S3zqooZ6Ba4lp/zcAFb7iERKQwQcF39IFJjdXECGADw0IE4gg674pYAnk4HoHPx54tD5daO5vxrugSkMjgiiqc7TVKAT6AT8R4ckbHEQCYR/IZBxJgA+XZjsR7vaoRpIxWqeqfXuGC2CxwudicwePEB1kNkaZCuwyF0DuKv/4sz9mzP/Qxdg3BDkBTMC8Q+loD6UGBzx0Kz6eAX/KArOQTlPHFoI4vVtf4rNuLrca9edRn4xBP7k8w+9AgZCgBfEUZWfEs8iFNZ3UO7TqmkjCO/rWdgco/yIqHcQWaC2EGTzgz5y/iXQAvyx3riyxxV/JeBriaGB9OrTA5g9/eokM+37GszqfA/UZk9iW5UnCtBqBl3XoNN6Ag/+zy6A5evPAp+TIFDn15gQw9rjrOzFX0s2JBVAxa/nP1a6AsNWYGjPNGPLTQgBsNUFvOA3Ht9o/rGDN0tWOCcxJGp+f7++kkP7PxcGv1+GjkaLt/fawpwwerQxBJNW4b+PJsYEgiAYYdEAGIlDNaAbRkIgK3ut0jKByp+8yz23X6GttmBmjwDvChgiYLP5V/zhH6/110sGcKo5CkggCngxnIPoPja0j2B+1BRkiYJiviaLJqghDI63G2nAgAxMCuDdnoD0wIQm+urMB3VuAwbBrFGgGgnhAFqg9+ujKsLxB3qGCQNEEtPinIQlAj4WgIw7/iXc9V/x/yUWFs2KH504bAh4aYWf4TrTLGTy9YbftyLeVOWNfYNyt/ji29mQnqMAltU3ioTtbX343yv/1u0YPUBz6zB702tQucnX0gWaFh6DgPdmhXaapGotw0SFz1qDiTMdd8h45HfcqCPRUhA3+NmKz1l9teCPaMd4urGaewRitNBDdahR5c3AfQmDCFT9vmtQEwqAYXX4XI2n23Z9B/Yb1FL+LWox6wHGbZSo6FR1LzyG+3hriSZvWT6jfXhl2cmQZJDrAbuYAqAHo1GA/EOgD8eGcU7A8eDvH4fQBuAhBL/Zp/vamPTrRENDGLTV/7E1WEPLDlP/PwzU4YhusIMUgfIPAr6Dhv5R4y2r8ldFwiFoYHnmr8TAHbhRQSZOctH598ZYhqt6wP7q/ouqe77RJxvzFYaji/z4vna4v5cUMDXqDAJ5ytktqtBDckyjvJg04hl16LB0xFfyMfD77PZjErGQRRjYIfSvoAXntks0ok8MsUC4KARWnYPlJBeIgLeFrUgDOHYCag0/XNAbWgRwQuLAsaQwIhC1g7+jCNKuT38JfnYSyTi+QQEwwHeT4/dWHYxJPxfOj5oAnRQqgU3YgGZSOaDyK3n/qkDYBKptzR3oD6B4fyRKjp2AzSl80YR/3P+/1vBjX18Jbu+YsrMRgbqPP8zrDLTAaupphfeZtyPs9BPztpLSBZjowF3woYRwBwOWaqbev15b7X4RWsiqYiY6ZkFEIoUwUA2OrkeEQE8HYNyD/rl3m88jCGgO/nPW3xy8x4Q/HBcM1dYg5q8N+B/SBSYhtD0EY1PRGLDoKIBHF3yLz4H/gSYQJRETgqeB2d4vC8L2NVnQn4PoVJJAcP0inahAfdXVI8CFszjRagCTtRdV7Sr895NBpRKXIT64RMFw/iw5eChhEvmmyUIH+k+Qu3cLzOAN6ILlFvgWnx3YWFDz0f38ze9GlfP6UQ3ojEY0gtqRIEbA5/WgQFhsEuIeL75uTzvqHktAWfj/OD6sQXssROcGiRgFn0QVkld7OznMDT7CJKzhMIqxW9B+LCOQdH4uyxIcE49VTSeLj0wKjzcp2oDXQA8YoDEGBLMW0BJw+eAxXejPV/IXd59/tp5rVyYXDw5BlRetSpQAcvgfOwVM8ObzBq/AQ2wX4lwkQV3vNhYFfn2LFgaoDU1ogqsfqGkJYmrj9Tr22KQwBLzbLuzDeA9yzyJjVRfwegWq0H+FThDPA6ZhZwX2M2Kh4waovCzAWJTzD/qY00c+6PM8coz08VNqglzx54LfHuTJK7z2rwX35ABLg1DzsZ7Qv7l/f2yXDlbf4C/irg0MJ0aCuD0wP74MrxfdFlX7tq+vtRdCpvt599EG9Yz3V+P+Oj/n4zLruZHcJ7oMt/MNp9eD6HEeFb6/TMfbWo85Pb79HJo8t3371/PuIAZqMvjPC34nVV6ZB4hEuA7AzA5cfU0y2n6ux89D/35/n2/vWY5Bf0qwf3tPLISO1Tap9qzFB6eap/beqI94NCCbGwgqOItY3CGl446CaQ8i2Q9g0AvmgJOnBoAA0gu17tsKtKS7D4udgCYERy2QIceCX/P7mBW+g/7D9S6Mn50CS0eAoQPDcBjopIA5+EcxEjLweRjXq0UbLIjcBxsGx2IZvlf0ATjz/6qypAmY7bhrk4ahsIis6ccXKHdueAfUgk+RWPCLh42c6zEeKyJpRTdRAOqBbl/Wq/uT+q+Fx3FoTIuCzc6+hN8j4veGjuAnhSE5gKnco3A3XwYlq2sq+lmP4yEOpqEoG0M+mGDYuYT0pKCFHgLHKt3T7T9p8GcWH+n1UwGa8X6kQt2x4CeqPexegT6o/Z4Cr313PHdgrsS2ZReLfpKIf+IMFnmVmwxQ9AhithYT73+p2s+JIVfrjwiHnpAZrSsr9CMstQXP1+1+510N/q8E/YoekMN9OMFvi5LvkRDsy9rgFCOoPdpgaQIWBZjf5KCSQszZJ1ivTvLokpen6tsJAVND0NFqb6GUGg2Im4Dyx9Pn7/0dm4pADAslJzTv+dKNrAPQ0wyySm7bj1RQgbAXsRa4R+mBJzpaQmHLmy0BLoL+Nh2ZRca8uUc6P37k97n451fvTieAE8BdZ2ItqFEK6oOJIYPsiU4woo140Oh+H/UC++gatHYcOFT+2y3AYvD1rM/fpxdUcsAi70c0OxAEP45X/hymE9XeoC0zfYhbcqfbhs09HpwnKMDR6g0mmYyKth/UcLl9ITGQ8N1S6s+gA1HvQCc2pluPvN2Br8SyZyfyxPP/VhCi1L1HWX2CQCuAE8TIq/sBYdANZmTIwqq0sb0HIzhhugBeUpBZLFyA8y+EErsBUYDZHYN9QAAooQwOws+uQlhdESSSqk5Qsh8LSYI6LDS1AbmOvLlRBqQIeITvM36+TP63VfE5hFClCTr9zEyVFwS3STQBy66DMHB+PJWIrfgGnYBx2dTboPa2X49GaBVlePA7CFx4iaGi4ns0aLVjMGvtPTDtmO4XEE8E5Kb/8qYai+NHl60LgAICcUCoJPVeiYG6Pxw/X9VFNVbFn9FNPzXoIRDTyzcpREYB5Fm1EQQn3KRi9wKApR8Tz48SwxnV3qM0q7ZhpdKvr0zfY+gO4oQf+EGPFYW/Xf5hwWsUgxiBbShGoGIx+D2eH1h2EeR3UQMH4zMaUKr4033nzkSkfQADelFbLOQCalxdxvN8mInhPas9bxtGJw29Fx3Y8429MAS0fL33Oeo7qFZeiToCC3B/VSNYuU0fgDnkhxGgMFdxiYEY7MYel+OHPH30IMeVFK1C79l+QdXVpFqHlMAXEf3EYDyfkkGdNvJ8f3RAXU0jpgM7jMNA5yCrtfzOicKG/M9bgEkEjqqPPDEcDfqVwGZv6zcO9avDfOhf4OmLFd9OLBHHdxp51HvOBlnAoQksYjASA1xnIhPsapTCPjbsGB2YevpPpgM73EYeSYIftgPgte6CWesVBB9QEgfnWYMgoeC8ql69bWoRIqYHvSIv/u26bj/jdqZ9KSGk74JRo6QS9PuTiSHm6Z62kLUGH0UO4rwWrhtRETkR4iKRdI8giJ2D2nUCMjsA0TXiVDb98NAf/rCMlajA9wesWHZrAe1dlwRyVI2jx4KkyUHSx7YDe6YD4tOC6XW01puEdAJwaEJzf1uATHi6ZlSCpBQscsh6C1xRcWEG4bCFeKcAVhVlDu54JQIkTT21hptIT/Afk0kMcS9BKfjBJozcDXCrtgbWXxbMAw3INQIxtQJPAGwXmYaBbYh4SCsuKwLOAQ5awKskCMmRg8P3xwlBfbosQaDqyZqBkyQe1CLQACoTgN4qbyHsPwkTiF2pYaj6MAXBmUosQHnUEYCsBL3MW39SNKMJ5PfoBsT33DVJCEbFnBCMOkHfvj6Xq8uw+dgRIhGgAiUqf5QgKDFyhe8nnYrlqn9sG1GoAfirubygX4H+8IM1CmQrMFAJ5ExzKIp54nPoVU2Auh6eBShDlTV4u5c4HE/fVvjFrsII0Ik6QX+Iq68jB19ziLoKC27FYe0gC+j1RSS+BgB7AvAM3m8HLdy5fV60C8RMVuhD1ieQB32MCCq0QPJuvuw5IHF/geMKwOPdpmsxBwVEfGEOgeincJqNmuSFIPhPq/xM81CWIIi+gCFBqDX3QPYd2OcCRo6GZBoA3AM+00aesAOQ7/2Pe/vBCXoguD4OBD1WfPwClzcui12AuH+gC0gEwW72KfjBCQRBr05D0IQc7N8PzOCMehPWK384MPVDJQim7yDdoiRTItzzFV/ZOX9sYFetP0fsQzb6O7wOoFjxk89YoQXv+BmSN+yYHYO+BsDRAXHhuJXsEFbdIEGZQWUkNVNzGA9NZUVBIQL7jASR0AclE4Pb7JN3BO72mG92+o8UG3nybj+mASh0FsLKn9GPxDrEcS2Au35BzHO1BksriIJdpqWjKR1wlpR4fN977rZqI+XbYjYDgVDpcYQalOYKMiuQbB3G6Pu/HlMbi9a0EMkksXtjvvXTfgMKAEZRN/i/O7yD8Da2S2Bdh3ICWfp8yuMkYl5a4df4vVWt4UF0yyqEnaT6swYyWB8/j111Y1ERS9oB0SLMtBGDEBD1PEHwtdjUEAHnqmoHU4wCDAoAS+lHwtu9eQLUAgmxVvAuMB9cELMV3m8EUtcBYYI9nkNIEEJYrQeUHfnzzRyC39j8CgSkir/E0P2odnAmAqDnDIhqrtV9BDNS2POjv/0pwKr6z1h/PMz3uf9ykFYq9TtoAXSwpz0HljdvBCVAPY6t7osv6gFhMpkX13rcfXQMIpuTsfTibkfOPRAC2meLRipI4mDPwMD5x+v3+Ey+qEfACwoUEkKQSMZxYJDz9R68PyP43yvo2aYf881rNQbZgRU/jp80QnW/hdXqJxMvCFxXQSNHpE8QiF4XI+wFfQcw7VL2Md7RRajsKgh2D+6SLAKPF356+/7yXYBTUgFy/38StUjFHweD+iiHh8/LV/i/TSvGk4L5x7F6AsIKbgb4C0YjgdGRIToGUx7cgS3JKP8pRcgak95BJGQbjaJdBYQ1qHYnYHL8F45QgHx2gLMQ2cDxBD/4SeR0LSDi5XzPQNjM4ySE/HGG6g+ugltLNSARn281BPtNO72eJLjdX4ITSEgpQvJYFEUg24f1qAYQNQdxx6Q/RcB85j9f+03zf2QV33IDPHegNgPABTfqFR8cZK9TA7/ll0EQbUUHW8Gr1d+MSadia+LRHwhunv87yWoJ3h/pRDwJAbDNQQFd2P2mH4kP/wDT/ZeN3CK3+ZjvgVpw4r20AMafb58j4N1UMknuj6iCx883PU9g2VHVH5JX2eEcPghSgRBCKPzK0Q3fknwPN0Hk0CyC0zBkz//7duEetgFjVtypASDI4CsknYJgYDhqsBxxy29+eyxrAZX75EEf8f+CkOcijMDDHx4ASYGGu8WHgPwpHJc0qOG8FgFTuVk0cRZVePFwHEIUEu8xSHoL5qWg4I7/HgOKXe2dcnu2SSdCGIDTA+AcxY1zYL6Q6AAFu+/1GvjKPSeEoJV3NiM4Dz9C6oWkEav+NWjPWXNOIkKgNTi2I8LeBgaZHJxqrC4oNXoB9pzzMws/OW3ghSyQJgjbygOVEDhoj4nHLld8HPD6UUMFVLIgKrTL7cFoBRLQgEdXIseZ2/HhFPKbk4d5tYWwwR0nIFQSD2P5gQhs6meVfB+Bkyz2fOIvX/zxqsSODuAGIOLtPNnmIPCrv6Kqvgz3q4tCwNl9lWYfnsdHj2HTgQw5IBHwULmfSu1jEV3gDFSxTBmqSEVqiYK2IkWcRiAkwV/cyW9YhqHXDw9dkNQAcO6HFNJT7oChfrPUYc3KY17zAd+evAwF2w5SCKLV4EuCEKsKfjBVWHu9Q9Arh4CoBqEMWYBsNX7YgKP/69uC3M7/mOOz232QT+ox4iCyJGEFP4oBHd+GVvXBwX35nqp7qeIbV6L6tdZub3ueJ+gBIKgC6S5gOQFxDoGr+Bv2nzqbknd7ph/EmXzO0o+kZdc/wqvQkAOUffVMzKtYgx5Vob1/+HAfCdzHSiXHenX35/2JTr3KZ9Ruj2lYiMhLIFoNyMq9hFroeYMTE0bSLbhb4l3YlFPa6hMd2jk8dmrDgdQCnC4/+ANFlYTB6ATlx2GDGXP1rvL+SnWHw+cJes5/rRWt4H2pw9GklD4uSMpwasIQiaYR92gIyFX5S8dtRZt/nCAH48VXW3hRE/HKOsGquj8EM85Q9cfeAV4XwNGAlmIFIwPYrfLKuxV476RRetzcdeAsRSZhiHizCKEIOHn3EMOWy5X4uIJnXX6sFiBFLaBm/THOQAkVJK9j6TKwiSDTBWpwHkSPQJX7U959uAkoaTUuug6oQCBz1Zlxm0OJSIoIw04M+7zCGuYiznCfHww9AN6Ir+HXA7lfn2oBSJ2FOOh8SzINfmcAyITq8JX/sOMPx6A9LeYtVfwgCBZhdu25OB9/XmWWNPUEPD5dUuJ68wd1AqD2+w1PI9KxE9BW5t3z/igdYGWiL7L+wPv9jgVY8f0ZcbCKCuLAHN+c5wa69Zpr0J9t2KnpAGzyiAIPiFalJ8/xXrrA6Y+/8NoDnWCPNwFJzf5DpVkHte8hx76P+HU1+HEytEeSEIzAsu5r6wPJGu6oLz8VrKofXLce+ywIHhNa/Dmw8LrptWXZ4NKZm4pr/QQ7Qk8ehMrPtAF7PQCD309QgRgRZMKgAbFREAfBBXNalbHA9cEHMo4IgIUuPjjBWEUFEQpYTkhVO43eRiynJw9Jjj8TOUIlJExK+0wA4gWgQvcFBHAc7P4/u78/Ff4CC5ATB3P3oUwFClYgcALcxzp/B9Ez4DUV8RjBbsCBrMH4dLNwIDaCGhA6o3pXksdBvYBsktrXDgNJKAFy1Z+ZGIy5NXgXoBT8a3ZgVSPIUAMV6DjLxhsV8wX4n4ibbONObHNyCr8Z4FinNFjg8ziiF5zSV8A99u7Zdf5OisvVaAAAG3VJREFU/kIPAJLWX3hUIFD6o7MD4WkHIMXBk4IftSrPNBJVk0OoC7ice8HGS8XBKDoz/YFBLaQi392lGpCMJfhD9xVkx5Xbj73P9V4m1j0v73x9FjDDPlYvATkgFAVWcdNvJBamliOjAwRV0EpeRymAe717kMYRyy/j5FwFBX0fP7Dyx8gq8wn2ZXi8GfGYR+lFcGJSxa3Y84WgzBHetlU4cvKY44Ps4iP9fsgsPGEhQTAcHqwwGCj61SoPexKwasXFqtxq8qhD9SixoBBYcJEDNzmIoi3J7QkoJActVHocTVpPBCDhElAvMDK1PT/Sq3DwB/ygmyB9GNhYDH4so4Foy48kkPtZfZEv1PQTxYpyX0EI3Bu+/5krcN8fgwVdwWu2JNVNWAk+PcOOPMNdGFyAZ5Aj6gicgzNfwuHZg0HrLxBWfjSRl88fVCo/apX/IBrIvf65ZxtEoK9Bec4KZIPLe76osQns46NwW0pUPCPAyMc4A/KXOwZzFLGbAqD5xhhbgBcWfoJBAlarcCSQgdQJ+Movnih4gjZQTw51rz588y/ZgxVUEAQ8soCfX8OR26JwujCLGFAMsOjnwGrlPuQw9D/PPv8BYVR7pG/eeFtQpsLzR2KFI8SwKj9KlX++HeLOPuSBKrKeHBi7L4b+Kx184+ptAp4Trcscv69oARVYzWgaK01H1X0K3zNSmARKtxXYHvwJuT+8gLGGWgpHcWOmBeljFB2Ckg6wiAYOqfxEK3GMCAj6kIiTWdCBCXhkjUKMgJcLk271N9uLSbtvvK0S69OXAvoA5z94VsFubbmZvx4QAnXgBnJxENyQjy38wef81uPhxMpPJIQzr5ckuUTKe0wZyN57iFTWga8GvCwlh5UqvYgmaNV9XSxEVWs40kkosFwA70RgNOu8mLZfR6wDiwRa35y7j08NksqPQhcfkRBK/J8R75Iz+9C8gJpqzwiIeZII3QnYOkJWbVEI5jNuA+o2BwK82ifwnpSgHwaC+GNAdmW2VXfC+vPu6wR6lBj84C9WfvivZyUhZMJlJhjSukDlFJ3g4AvGJfC1iEpQJ/CaEd7G9wds7p71+odruKrHip/C7RdsxeVjzIxhoNkFGOW/+sk/YVAGtltfzZAIfzix8gcHhZCXpcGN2u69qWqD9OlRFAy7x2fQBhHUiETB+DocqvArYt98f+AEAXApsEmEcNLC0t2uPHCqPQIXwHYDfI4/9+8LMpchqr5HK39MJSrBXwnutNqjovjHFdq+fcHLp7YLR4mGgduW5hFpAXUoL4cTTuW5HJSkB5PC0S7A+8c+837DyoM1J9iv/po/o3BunlDqPjOSO/YbLFd+FGy9sxKFeT8b+nLNPrkAyD53FtT27yUS32yqUaEGTMBiASGcZ0FmK8nWxbvjC1q6WQC4VdWdAcBY8eFoAzIrC0b7Wt8wlPcIdE1FhUWeKU1Igv8Q/0dl4k/NnYSxdlDon8diUDeuQB4c8XVzcahRgyyZmNC+LAgeCfSVALde8/t1DCYawNoePGT83wlOpFUdOZKwxn89OsMEf0X8CxJCBN/dwKbFwkSMgx0ACJJDJD4iC1JEYh6XcEqVHpx4+J4I4UiAl26r5x64sttvSlAn3LBuQCz6edU8C+J5epBrC4YP52EFDgHrCw1B0eU9bOaTgh3wmYvQV3Oqqcf53XnVNXUBELX1xtSgFrirlII5d3HFulxBCNEfZx0h7K2f34XwdHpuYQcguN189Ow/nPXclaUcqMH5leCXjKOjbv3F0a7i2ZaRHmBe5zwnhA9S736ZC8AH8LHkg/T5znYgmES1dtuzGo92qwHIquiWX+4KgVLd8utv9Ml1BQNhEJW/FOgweiTguCUoQHkEwYhjfQIgm8eAzPKzHqAG5xGiiPyxeGRRaYetUpDVpHVC1T9bHGyaknb/TQTnuG7rDYwYCUT7/cMjtILzA+Go/FPw581F/mWeTkDuBsBCAK8ki+A29nMzPn4Rzjv6QV7xWW4fzQFUxb9jQQ1qc28kMi4mDl1NBr4usIsz5ltZqNm7AeJXfuTHd7nioLEyPBISU+8/tP1AC4Il/n+YGmjg2NiBRdl6yCw//zG5ph7bqaBuz8B4VMU/TqSsNPbwCeZA1cdxyG9SgKzRZPL+GXFOiH1/SFZ9wX8M3zUgvH8a4rMBjZj/h1W9MrwTiN6MlsCKiI4gycBzgV/xUaQGjGDHwHiYi0VIzeEAasCpNuL76AC7BIEl7i4AIxnAfoMxk35eJbZ68wWEUChs8IPz/EEE9BkUoNA4RCWSLJkY1h0Y/dG9bVCtUVPe7QRhtStXG4nOECDfUxc4Uw/Ik8JkA9o9+a83IrfHH11EdFUWc4phNgVFWkPsIHBnCvCCYBSgqEN9qtoXuwHhByYoJJA7BxIkkRwpDGgAHo+vQ3ZGOwCFJCJKUAx4MBpFZWvReeLgtBBkDDQu2OJxXa7SE/P4ZiUPHABjY1DsFIhPAaygWewiXK72hHjow/k8gCL6gKES8qcDZ7A+EhYlWCPGCX1wXIwzkQEKt8cP6iqkC0FEhFj/ZYtvXCtwuBLcDT5wXN+9H6ZEIkTwV/x/s78fXFX3siWHEKrC3tw7EFZ31Ll7ttknQyEMGgAqCaVe1bGk8r8nFWCQQR0h7CY0dsU/mIeIuA1AGCo02Q0YVXxub36sG1Qgfo0CBBUXxap+ECFEycQVyViBEBFPt14TK9rZHB9EwMG7DPXOv0OVHkdtx7OSCXfb3av4CFZGTwQBwT7/hKPHE4PzpJ4L4+FM9r1n8B+B+9R9I4Fu9brYUZgCunZWNxdQgIs8mASBQ4F8hJpEiaf4GPihk8FdAxin/kybjZjTj+mAQy6ihZ9whDvHAWB6BKrBXQr+5SBfqPaINwiz12UIwoTmbPACZY/fshBBBKNlW8ZCHwH/cVKSOZMm4Mxk4OwE9JeB+EFkn1IzcPQoiSB4vGgNeJSoik1A7m0TCmE/HrggB+/1M12C1Z18ACGoIeH1pH2IhAqFWgBq+kDFEWAvA3X8tpW0cnSD5WAOriOHhnYraF1eLTkS8P/QsHUBdtMPnOrMaANJE9AZiaKWII5Ue/8PTHn/UcCSTgIF2xN4zdmAQYIAKeBFl6FiO0aKfq5jcImHfPwTxcEdRmD3LcFoAva1Hdjm9UgGggI9YOoPkOBYLsT8HlG3nucMDGkOOJ8CkNOELdSO7D5qqAeJYBb2GpABgRi2gxLITgrOQ9C937HgB+0i7MeRx3gfPWCXLtgbLJAu/gCFBPzRX8eADJqCvA3FViC/BlOQC4LZyrBq8BdQAOUKoKjqR7v7EFfVFMojPgEoSlJesNIePyLHwW9NRgq7E6HvUN8A0yj0wyWDHRZ3J2A1jHdMyu3hCGwSDwdRir7h9VP7AKLgPoMCgKziOFLtrUm8aIFHlgxYfz8WBYUU55iAXauo+evJaIK/NTgRJM9sUcZRzcCnMdNKMJc7usnAyrpxHYkTRHK+n1HxS01LheAHqRWwKIDqLvQC0+PupHZgBawfVGsiniTVHwZHRqbUI/D4Cd+ftgyLAR1ehkIiqaKFw7MJEwUIuK5zsu4svoFYCFKgBJZACBuppOId2RDkPZas8H9kULcA9a0KTCQDGtpnzT+RMJiOGseHl4BQ1C29AWUXIIf/OIwwqoNEK3SCuA7FRiBrE9B4/PcrGJ1OQNj83F4Xbol/TgVHfMiIZLAdcaVkgh8sLrd+liNQH/FqsNTfj15m1J0X+ffZuq/gTY7QnvIfJz6UzBJLs83ItQpt3RfZz5iuGfNPajpngUm0R8DoA5jDlzsOTAwZjzsC3Jjxg7H914PjlcskGdghgx9HG4OOQH34uwQyzz61/0qiYNQjXxECuWYbGM/DrjtPH/Mw/K+gBLLSA+cEfPr4MroArzcDuybbr8Zc72i2UnzeHnTgzD4Ug78SzIvCoARVOQxaFFR3TzWnkkHUVFShEuqKxZnKz4p4YYcf8ZhYhuu8wFgSHcuuwCJagI4bgchJQK/qe9c/RT6nGcg6KGREJpb+MI0EY/b0jcsni3AJBeCQNsBOFVYoApcM2Aom4VFgIRdHpeIG8D3YaxBD+qCiQ+rBOSVnci8hzkAG1t/pgHA4uwDzmu8xFKkkkIqCfkIRs204r/hiDgutoAAcowBMZ9+KS0CcXVBOHCvJw2jMQSJyeoeExF2DuTuRcuWAo9sefyUQ6/oBaIjPtiRH1KvQKvygAHb171d+vc4GRMDPoxN/kL5pwlVh1mBQ1quQJAJ5j0TgOAis+h8d3mnC8xTKE34+8sDNjyVXE6nFMN+H39TQDmocHScENvN74LoGScGU4f7g6IG3n3C3qnG6JBS+Z5tHOOzRYQx+u7MZmAl0OSsRLAS/VIKfRAWU92+12aaVPksGDBWQuCMvgNy2M2Mt8EwqbjosZAec5xLEAmXmcFTHiOWARWglpNpjdEtBQRxJJU5VL5/7F1X86XntXgUK4q+KggsUoIIK8oA+kgy4+zLaACqQGTVOX6MBWdehL6BxHn+tlyBMDGAqufd7WOX5WTJwKYDfXJJP2GXDPk7Tj5Ed7BOG7DMFaBRAJgI/+H2Ngeb2SKb0zkoGlQBHkefDr7xMA5HZeJPtKIzyApI9gmnPgf1c3mulfhe0gFekDCdNFnrOwi4Gs6eTACNjB+Uegcgojog4V25P8bctRYY6RL8AJklE9ACFAGZdBEahd4d4CmghFhbzcwaXYH5qTlS6DY+KfNH5Avzjo2JJ0poDkSCMxLn73H/eB+ifvgvyIFCWAji7BWC8hd0qj0FziMdrS70BlVbgamIgcmotGZDNPwm0L9l5iHv7WRoAFx57ScFS2r2iwot8oKu8l+TOCOg2mZ2nFdjTgOFQENzKkJ8OjEnsE8f6AzyXwT6MNF3RDRnuj0Lwo6wTlBMDIyqaz6G+RiLJMg/KUrQV/rh9uH0tWduwoxmky0kSMQ+rnXxZsGadgnxfgk1pCnsIsGYltvfdzTOBIclIsN8MLAGcz5gBwj94AE8DuC9Molip/JGwB57nRyJiyD3pyk6q5ij+3TzRLohcqyqCEQBTepF15+WVmW8SEr5jMUUkx3oMIsrH3ndwAQganKzyMpOJNxMQooGBYwcByw7axIhgPRGEr6GSGJhkAELoQ1YRg+dPeD5IIRDIqq5PA2Jh0Rq0YcS8XBi0ghGRFpCtWTdum5+yLOsQf2EuYY8AfnbQZDgCjHxBSKwTGpt8QCIDVH3/4H5OwEvldhliINwAFLsEyyIfGKV+vm3eEehVqKTdNxtDiPoLHCRiuwTJxCECxMDqDjTvZ63KaPKvRgV2i/F3ohm88V8LN8hgJcXD5pVGIPPNn9EBqSQC0I4AMxBUcQNCkarkFgSn/oCs9GCVep4eUG5BRAOcQOCWlGSc3If0IFqRfURQGRrKewPKEJ9sLnIowKCcw+f48N6UHjqYtgInaCCkBbPSj8VEkCr2g8U43wY1xX/BNkwreQrzg+oaJghOCGTU8RBxuIp6VFOGoEXgEsBLIgV6gBgxoLSI5CgiYNT+GBHsU01GthrceiMUtv9KgAYktgVNeGrBbtiOQVi9x8WjiAW7UNUnm4Vet7WtsFgDCDYEwQ/EVL1PnQf/xCDLTowTh4c4HPRDoQaiwhKIAae4B7xgCBydI/CDPOrevK0FR4p6w3VfoXgQiB3T1N8Y1PCD0X19JqcHGfzB5WkQE4p/kdeXBcEVUXEIFqSij82lMyrWq/7c+LFHA7z5/dwOHHg8s/Y8C2CmhbmALtare+4UWLfb25BmXABKABTniC8gRAP2yvDAiUAsElnrxFzITQa/sAFecAOY7zPV/8jMQHSbWAiUPGkQNABhw85xrSCv+mMSzFR8+7mjw01A8f4F8S/td4jnDHYxpT8/OEyV3gz2+GTfdAeAszswfJNGlQhEIjB0Bls0BKn4Iw7WKu9f1gmSagmvqleEwJwnZwjO7npz1HdCJ1hS/mlBcRXyF3i/M7NxqJFoeH27z7nnJaBmpUZKHsTbGUc1ALEoIGsGYl9ixS50gjAT/VhB8IzvGTrBVfWEz1MzAkRFTtecW731VdjNQPukVdhdn0Y8d/a7WYH6i/TBPBzUFwAlHwtGHOQISrgb1AMUgDETTA3+THAdeRJhg59V/Ektofa9I8wxVICkC7QQSAd2O3cftzPzdMK6aA4iZI4ILfYRbb9RgqICt2AxVnYZ4kkBvHOBxT/zN9ybHx/f5Ql2fkGCX6ANm6F8WCfqAS+Eq5AGcHJd2IFHagTMHAAj+mWBnDXuc81CjhsAi5dL2K8QCYI1aJ/PJtSSxEFXASv7C2I3ZB9/a0j/7nDn/j1pHsz9Jr8fNpxPBUAUUYD4wz5GBlmyAiORjtAIGDFwzSUwqiNZ1d1tPiB7/Q9VeI9KeJU16/knkEeQJEALjY4rkp74fCZiMDSA/PgvT/aT2gYgp5E/P29AKBQAo6TRth5T4VesQFb0i4K7RA2MZpgyFXCEQHCOixuYMPgy2L7+45ezSSKt2oUkURlpXkEMOLSiXPuDQZjk63N5bmzOSxQdLHX7AhwUEA0BAeQPJIQzkAuFlOK/GtyLdiGDKEBdllQ7YouxV2Xdwza9So4Kp5Z0yAgUhTlJgFzSFrznIHYIwKcCu2/L3LsCg6UI1b1/CA+ApIV5/32HqOIjdQusE4azip5Wc1b0q/QGIAlaWEJbXP3r/L+AEipw/+BtkQVY9fIM2i/ZhgVEgJO6DZ1ksVtlYdoQAPhVO0oKmYBmnAYco4DRCRB3TwCziptaE0auER9/VzRqKNOEYINOQg2m1l9GpGNQAhh1v6UmxNQh2M4+LmlUzll0OTjYQOaGlZAEMCrdhmBphaMBwBADrSQQc3//He8KgFETT7p6BHnjj2X9EXsDjrgBS6ihoAmcSQVYmE4JgYWFpp1waAQRoqDzxDhU+HxSnZHz/9JEY6Y5MJA+cwoWrt99+U3Mc/9g/NQTFaigAEtwB1yBzwzucZSX7RZEILhR1d5GDCsBLVUdIQvsldZfEJt5i/MHx2hGJZFkVVyK242iFeh58oBUFqIQbkfp2DV2X0CkAYgv1sU+P+I/HmBu8nErugdRnUWhfp+A/ddlbEH3uQlBsNobUEMHasK1HOYn8BEEvCUaiuigXRIKj+sGOPA4KAWz9/s7WxcgB4+a6/fI2osEwv4yOENAiPf+wQhbc/5f0gGisWuQaRFmGoIqguARWsBQgTTocDLMT5OJUQnhqdCEig+/EShKSEgTVV0MBMnz04BcshPnLk/+OaV0/dwKzB4QUt1NB6uTDfGOP+cNm9mEsBAFiM7AQh9AKVEU75vy68jeOxrUC4mDEuYO0oLqoSdHaEF2eXYYSm0V+oEOwpLmYFOF3Z4CmAeBTIGueiIw2xoKPzDBJVBXQ5g5O8/twwA+QguIjJt3+g0NQEcDfUXgO5gsqlTBLkQLdl86K3CWneitQ8sg/5oWAUJP2C3V3RoEyji5n4b9lB4t9pz2CA+cAFn1Z9I/uzYsU/ELtEBOCHYQQqGcFejV+yeuRJX31zsKV5IGjway9z6PLDxKwNEPsBuOEiqw57jGgOtZ1Y++T50AuMFl7hPIbhskiOwsATtRoc7rS7dXrpcgrMCGJca6ELJo+Y0be0BW5ZKGcFz4y8W9BduwcDnK9iO5fagsKpp9ANnvDPxeP8THNyIVFo1AMas8Qk5v2Ytm0LCCYAXqn+wQsPTBh/5Bcnne14Os3uCQt28vsK1WUESJFviBgAW//3u9PLxusXchcCR2WsNzv/ImvgZzzkUByDUAIrjTvmSHAowpJBQE4SUlxMxnARlQbIqkArVAJ6pBBvELCCKlkyCDAP45BYfEPfcUpfMch3Vn4bheYK4E66BxAxHSVd5INgEPgU/NBCDfNQ8Ho1CoINAPQAW/QT8OCIZlNFCB84XhoDChFByHGjx35v9BLgyhmojqHYb5QYXnuAecvua0hZe6BV9f7v4ibvgvamrmAc1TmaEir0LQ9h97eYAYVoM/nWA60i8Q3Ifezha9BqaaL3zvqd6IAuwwLSCCuCLuJWch4h30giPtyiAphKEBcCu9BV5wwzkMxID8rhMwdwMhcSFgrBT3RUTQboAUg3+p+Qe1IGarOioVnazmefV3lHpwA0AcLWCahUiXwePHWJsP+GH1gnp/we5KfOhJAbsj0H/BIEb04TbrTPsAyb2LLu93KwfCvn5PLAwrOXAa72eEQRo1CNdw5IprsAZ3hApy9zlcITG2vpCihsRSYxNS+J4vdBZ6B52eqRcQ/QXmSjAWSfa/5GA5qEg4iJFtm624AqXLrSA2gx8p1Mdqcghv41S0lSp/xAYs9gakQc4Ie2RTUYwYgt748mV+FU1Xgp14eW3XYZ6cdqGTNHwHICTwEeTPl0jEZwIgP9gDEaogeg5IHWCF+1eoAhvEKPB/EAeTRsM/pSAP5wjWEUMM1/NJRhwJbpJSgK7S7zF3EOsI5jBQBK9DV80Z8Y0COzvmWzJXgDl40KEC6cqvqgi4OB5cpgLFYK/1CvDiItXqC6/S87wfAUfPtxqfGNzlYaOjlf1IsHPPvffHgDAoEeEST4ZLZUd/RSo91/BjXY5ggWgQ4In3fyj4mUqPrInHOCLKO3wUwRsfyXpt1nEIRLrqcWeTuk7bigsbid1zD4iDRQtnIdQsyIXnFCn1I9D7ADgxEhOvR5AJosoUbu1FkJyYCi9OhQERoIx+4AX/YqUXQhtYEwKN4Cy1HntLMmtaAQpqfrT/UCoLSxeswjA5UWPPi0mjajUWxMTdVusNvt/ChMdmILK5IRMFu90BMEzFYHdg2GAgeYVHMMJIBTA7EFTx/5fpgTFXz9w/en0ZjD8kCDoKPNGwlB01BmoWQbh+AxR689mBponGJOr9OwmMu3dtJ/ylW1Tik4ElUPmR9RqII+pVhD9ychABMQ51gOIZg+/G+5mGIzLB1JJC5WhzYjhJ7IWmLDpA8jzsAafUPkB2WnFBF4iSxkq1ty7f25rv/+EQLOxs2oUdTSA9HIR9swdBlCcFe9owPC3XWDDC0ISVzsEVbSCF/sWdA5Fu4HJqankp2SeQCYYrImNalfmhpVxYrGkUS4LeSUjg8dD7+D7w/ybIfy7vlB9/HJ978zr7/45Qgajzj+4EjIK/ULHPRAOlKr/aG0AFcqCyu0GcW45Igh6JMJmhA49/U+cEssHNJhtXDC1MOya3j/sAiAGcrEtqtgjBD6wEzSDc7D8o6C8rIqAZyPk+NQoNLAZ1hR64Yl1FBY648smUYKnSg1Xwk/0DyRyArByMUobyByhCcPnOaPyoegREFS4jNfYAw+IHCjdC1J2WDZBke/OyN85J24WiXwDYPoJyYuCD238ulvuzwt6KgHf0shWKsqCFFGjB/w8HU8eeTED9wAAAAABJRU5ErkJggg==";let qd=0;const jd=(a,e,t,i)=>{if(!a[t]){const s=a.useDelayedTextureLoading;a.useDelayedTextureLoading=!1;const n=a._blockEntityCollection;a._blockEntityCollection=!1;const l=ge.CreateFromBase64String(e,i+qd++,a,!0,!1,ge.BILINEAR_SAMPLINGMODE);a._blockEntityCollection=n;const r=a.getEngine().getLoadedTexturesCache(),o=r.indexOf(l.getInternalTexture());o!==-1&&r.splice(o,1),l.isRGBD=!0,l.wrapU=ge.CLAMP_ADDRESSMODE,l.wrapV=ge.CLAMP_ADDRESSMODE,a[t]=l,a.useDelayedTextureLoading=s,Rl.ExpandRGBDTexture(l);const c=a.getEngine().onContextRestoredObservable.add(()=>{l.isRGBD=!0;const f=a.onBeforeRenderObservable.add(()=>{l.isReady()&&(a.onBeforeRenderObservable.remove(f),Rl.ExpandRGBDTexture(l))})});a.onDisposeObservable.add(()=>{a.getEngine().onContextRestoredObservable.remove(c)})}return a[t]},Oc=a=>jd(a,Qd,"environmentBRDFTexture","EnvironmentBRDFTexture");class Nt{constructor(e){if(this.VERTEXOUTPUT_INVARIANT=!1,this._keys=[],this._isDirty=!0,this._areLightsDirty=!0,this._areLightsDisposed=!1,this._areAttributesDirty=!0,this._areTexturesDirty=!0,this._areFresnelDirty=!0,this._areMiscDirty=!0,this._arePrePassDirty=!0,this._areImageProcessingDirty=!0,this._normals=!1,this._uvs=!1,this._needNormals=!1,this._needUVs=!1,this._externalProperties=e,e)for(const t in e)Object.prototype.hasOwnProperty.call(e,t)&&this._setDefaultValue(t)}get isDirty(){return this._isDirty}markAsProcessed(){this._isDirty=!1,this._areAttributesDirty=!1,this._areTexturesDirty=!1,this._areFresnelDirty=!1,this._areLightsDirty=!1,this._areLightsDisposed=!1,this._areMiscDirty=!1,this._arePrePassDirty=!1,this._areImageProcessingDirty=!1}markAsUnprocessed(){this._isDirty=!0}markAllAsDirty(){this._areTexturesDirty=!0,this._areAttributesDirty=!0,this._areLightsDirty=!0,this._areFresnelDirty=!0,this._areMiscDirty=!0,this._arePrePassDirty=!0,this._areImageProcessingDirty=!0,this._isDirty=!0}markAsImageProcessingDirty(){this._areImageProcessingDirty=!0,this._isDirty=!0}markAsLightDirty(e=!1){this._areLightsDirty=!0,this._areLightsDisposed=this._areLightsDisposed||e,this._isDirty=!0}markAsAttributesDirty(){this._areAttributesDirty=!0,this._isDirty=!0}markAsTexturesDirty(){this._areTexturesDirty=!0,this._isDirty=!0}markAsFresnelDirty(){this._areFresnelDirty=!0,this._isDirty=!0}markAsMiscDirty(){this._areMiscDirty=!0,this._isDirty=!0}markAsPrePassDirty(){this._arePrePassDirty=!0,this._isDirty=!0}rebuild(){this._keys.length=0;for(const e of Object.keys(this))e[0]!=="_"&&this._keys.push(e);if(this._externalProperties)for(const e in this._externalProperties)this._keys.indexOf(e)===-1&&this._keys.push(e)}isEqual(e){if(this._keys.length!==e._keys.length)return!1;for(let t=0;t<this._keys.length;t++){const i=this._keys[t];if(this[i]!==e[i])return!1}return!0}cloneTo(e){this._keys.length!==e._keys.length&&(e._keys=this._keys.slice(0));for(let t=0;t<this._keys.length;t++){const i=this._keys[t];e[i]=this[i]}}reset(){for(const e of this._keys)this._setDefaultValue(e)}_setDefaultValue(e){const t=this._externalProperties?.[e]?.type??typeof this[e],i=this._externalProperties?.[e]?.default;switch(t){case"number":this[e]=i??0;break;case"string":this[e]=i??"";break;default:this[e]=i??!1;break}}toString(){let e="";for(let t=0;t<this._keys.length;t++){const i=this._keys[t],s=this[i];switch(typeof s){case"number":case"string":e+="#define "+i+" "+s+`
`;break;default:s&&(e+="#define "+i+`
`);break}}return e}}function Zd(a){return class extends a{constructor(){super(...arguments),this.IMAGEPROCESSING=!1,this.WHITEBALANCE=!1,this.VIGNETTE=!1,this.VIGNETTEBLENDMODEMULTIPLY=!1,this.VIGNETTEBLENDMODEOPAQUE=!1,this.TONEMAPPING=0,this.CONTRAST=!1,this.COLORCURVES=!1,this.COLORGRADING=!1,this.COLORGRADING3D=!1,this.SAMPLER3DGREENDEPTH=!1,this.SAMPLER3DBGRMAP=!1,this.DITHER=!1,this.IMAGEPROCESSINGPOSTPROCESS=!1,this.SKIPFINALCOLORCLAMP=!1,this.EXPOSURE=!1}}}class Lc{constructor(){this.previousWorldMatrices={},this.previousBones={}}static AddUniforms(e){e.push("previousWorld","previousViewProjection","mPreviousBones")}static AddSamplers(e){}bindForSubMesh(e,t,i,s,n){if(t.prePassRenderer&&t.prePassRenderer.enabled&&t.prePassRenderer.currentRTisSceneRT&&(t.prePassRenderer.getIndex(2)!==-1||t.prePassRenderer.getIndex(11)!==-1)){if(this.previousWorldMatrices[i.uniqueId]||(this.previousWorldMatrices[i.uniqueId]=s.clone()),e.shaderLanguage!==1){this.previousViewProjection||(this.previousViewProjection=t.getTransformMatrix().clone(),this.currentViewProjection=t.getTransformMatrix().clone());const l=t.getEngine();this.currentViewProjection.updateFlag!==t.getTransformMatrix().updateFlag?(this._lastUpdateFrameId=l.frameId,this.previousViewProjection.copyFrom(this.currentViewProjection),this.currentViewProjection.copyFrom(t.getTransformMatrix())):this._lastUpdateFrameId!==l.frameId&&(this._lastUpdateFrameId=l.frameId,this.previousViewProjection.copyFrom(this.currentViewProjection)),e.setMatrix("previousViewProjection",this.previousViewProjection)}e.setMatrix("previousWorld",this.previousWorldMatrices[i.uniqueId]),this.previousWorldMatrices[i.uniqueId]=s.clone()}}}class Jd{constructor(e,t){this._webGL={load:e,loaded:!1,loadPromise:null},this._webGPU={load:t,loaded:!1,loadPromise:null}}getLoadCallback(e){const t=e===1?this._webGPU:this._webGL;return t.loaded?void 0:async()=>{await this._loadAsync(t)}}async _loadAsync(e){if(e.loaded)return;let t=e.loadPromise;const i=t===null;i&&(t=Promise.all(e.load()),e.loadPromise=t);let s=!1;try{await t,s=!0}finally{i&&this._completeLoad(e,s)}}_completeLoad(e,t){e.loaded=t,e.loadPromise=null}}function $d(a){return class extends a{constructor(){super(...arguments),this.MAINUV1=!1,this.MAINUV2=!1,this.MAINUV3=!1,this.MAINUV4=!1,this.MAINUV5=!1,this.MAINUV6=!1,this.UV1=!1,this.UV2=!1,this.UV3=!1,this.UV4=!1,this.UV5=!1,this.UV6=!1}}}function e_(a){return class extends a{constructor(){super(...arguments),this.PREPASS=!1,this.PREPASS_COLOR=!1,this.PREPASS_COLOR_INDEX=-1,this.PREPASS_IRRADIANCE_LEGACY=!1,this.PREPASS_IRRADIANCE_LEGACY_INDEX=-1,this.PREPASS_IRRADIANCE=!1,this.PREPASS_IRRADIANCE_INDEX=-1,this.PREPASS_ALBEDO=!1,this.PREPASS_ALBEDO_INDEX=-1,this.PREPASS_ALBEDO_SQRT=!1,this.PREPASS_ALBEDO_SQRT_INDEX=-1,this.PREPASS_DEPTH=!1,this.PREPASS_DEPTH_INDEX=-1,this.PREPASS_SCREENSPACE_DEPTH=!1,this.PREPASS_SCREENSPACE_DEPTH_INDEX=-1,this.PREPASS_NORMALIZED_VIEW_DEPTH=!1,this.PREPASS_NORMALIZED_VIEW_DEPTH_INDEX=-1,this.PREPASS_NORMAL=!1,this.PREPASS_NORMAL_INDEX=-1,this.PREPASS_NORMAL_WORLDSPACE=!1,this.PREPASS_WORLD_NORMAL=!1,this.PREPASS_WORLD_NORMAL_INDEX=-1,this.PREPASS_POSITION=!1,this.PREPASS_POSITION_INDEX=-1,this.PREPASS_LOCAL_POSITION=!1,this.PREPASS_LOCAL_POSITION_INDEX=-1,this.PREPASS_VELOCITY=!1,this.PREPASS_VELOCITY_INDEX=-1,this.PREPASS_VELOCITY_LINEAR=!1,this.PREPASS_VELOCITY_LINEAR_INDEX=-1,this.PREPASS_REFLECTIVITY=!1,this.PREPASS_REFLECTIVITY_INDEX=-1,this.PREPASS_OBJECT_ID=!1,this.PREPASS_OBJECT_ID_INDEX=-1,this.PREPASS_OBJECT_ID_R8=!1,this.PREPASS_MESH_BLEND_TAG=!1,this.PREPASS_MESH_BLEND_TAG_INDEX=-1,this.SCENE_MRT_COUNT=0}}}function t_(a){return class extends a{constructor(...e){super(...e);const t=new.target;if(!t[Symbol.metadata]){const s=Object.getPrototypeOf(t)?.[Symbol.metadata];t[Symbol.metadata]=s?Object.create(s):{}}const i=sh(t[Symbol.metadata]);i._imageProcessingConfiguration||(i._imageProcessingConfiguration={type:9,sourceName:void 0})}get imageProcessingConfiguration(){return this._imageProcessingConfiguration}set imageProcessingConfiguration(e){this._attachImageProcessingConfiguration(e),this._markAllSubMeshesAsImageProcessingDirty&&this._markAllSubMeshesAsImageProcessingDirty()}_attachImageProcessingConfiguration(e){e!==this._imageProcessingConfiguration&&(this._imageProcessingConfiguration&&this._imageProcessingObserver&&this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver),!e&&this.getScene?this._imageProcessingConfiguration=this.getScene().imageProcessingConfiguration:e&&(this._imageProcessingConfiguration=e),this._imageProcessingConfiguration&&(this._imageProcessingObserver=this._imageProcessingConfiguration.onUpdateParameters.add(()=>{this._markAllSubMeshesAsImageProcessingDirty&&this._markAllSubMeshesAsImageProcessingDirty()})))}get cameraColorCurvesEnabled(){return this.imageProcessingConfiguration.colorCurvesEnabled}set cameraColorCurvesEnabled(e){this.imageProcessingConfiguration.colorCurvesEnabled=e}get cameraColorGradingEnabled(){return this.imageProcessingConfiguration.colorGradingEnabled}set cameraColorGradingEnabled(e){this.imageProcessingConfiguration.colorGradingEnabled=e}get cameraToneMappingEnabled(){return this._imageProcessingConfiguration.toneMappingEnabled}set cameraToneMappingEnabled(e){this._imageProcessingConfiguration.toneMappingEnabled=e}get cameraExposure(){return this._imageProcessingConfiguration.exposure}set cameraExposure(e){this._imageProcessingConfiguration.exposure=e}get cameraContrast(){return this._imageProcessingConfiguration.contrast}set cameraContrast(e){this._imageProcessingConfiguration.contrast=e}get cameraColorGradingTexture(){return this._imageProcessingConfiguration.colorGradingTexture}set cameraColorGradingTexture(e){this._imageProcessingConfiguration.colorGradingTexture=e}get cameraColorCurves(){return this._imageProcessingConfiguration.colorCurves}set cameraColorCurves(e){this._imageProcessingConfiguration.colorCurves=e}}}class i_{constructor(e){this.name=wi.NAME_PROCEDURALTEXTURE,this.scene=e}register(){this.scene._beforeClearStage.registerStep(wi.STEP_BEFORECLEAR_PROCEDURALTEXTURE,this,this._beforeClear)}rebuild(){}dispose(){}_beforeClear(){if(this.scene.proceduralTexturesEnabled){je.StartPerformanceCounter("Procedural textures",this.scene.proceduralTextures.length>0);for(let e=0;e<this.scene.proceduralTextures.length;e++){const t=this.scene.proceduralTextures[e];t._shouldRender()&&t.render()}je.EndPerformanceCounter("Procedural textures",this.scene.proceduralTextures.length>0)}}}let s_=(()=>{var a;let e=ge,t=[],i,s=[],n=[],l,r=[],o=[],c,f=[],u=[],d,_=[],g=[],E;return a=class extends e{get shaderLanguage(){return this._shaderLanguage}constructor(S,C,p,M,R=null,b=!0,D=!1,L=0){super(null,M,!b),this.isEnabled=(v(this,t),v(this,s,!0)),this.autoClear=(v(this,n),v(this,r,!0)),this.onGenerated=v(this,o),this.onGeneratedObservable=new ue,this.onBeforeGenerationObservable=new ue,this.nodeMaterialSource=null,this.defines="",this._generateMipMaps=v(this,f,void 0),this._drawWrapper=v(this,u),this._textures={},this._size=v(this,_,void 0),this._textureType=v(this,g),this._currentRefreshId=-1,this._frameId=-1,this._refreshRate=1,this._vertexBuffers={},this._uniforms=new Array,this._samplers=new Array,this._floats={},this._ints={},this._floatsArrays={},this._colors3={},this._colors4={},this._vectors2={},this._vectors3={},this._vectors4={},this._matrices={},this._fallbackTextureUsed=!1,this._cachedDefines=null,this._contentUpdateId=-1,this._rtWrapper=null,R!==null&&!(R instanceof ge)?(this._options=R,this._fallbackTexture=R.fallbackTexture??null):(this._options={},this._fallbackTexture=R),this._shaderLanguage=this._options.shaderLanguage??0,M=this.getScene()||bt.LastCreatedScene;let H=M._getComponent(wi.NAME_PROCEDURALTEXTURE);H||(H=new i_(M),M._addComponent(H)),this._options.skipSceneRegistration||M.proceduralTextures.push(this),this._fullEngine=M.getEngine(),this.name=S,this.isRenderTarget=!0,this._size=C,this._textureType=L,this._generateMipMaps=b,this._drawWrapper=new nh(this._fullEngine),this.setFragment(p);const B=this._createRtWrapper(D,C,b,L);this._texture=B.texture;const F=[];F.push(1,1),F.push(-1,1),F.push(-1,-1),F.push(1,-1),this._vertexBuffers[A.PositionKind]=new A(this._fullEngine,F,A.PositionKind,!1,!1,2),this._createIndexBuffer()}_createRtWrapper(S,C,p,M){return S?(this._rtWrapper=this._fullEngine.createRenderTargetCubeTexture(C,{generateMipMaps:p,generateDepthBuffer:!1,generateStencilBuffer:!1,type:M,...this._options}),this.setFloat("face",0)):(this._rtWrapper=this._fullEngine.createRenderTargetTexture(C,{generateMipMaps:p,generateDepthBuffer:!1,generateStencilBuffer:!1,type:M,...this._options}),this._rtWrapper.is3D&&(this.setFloat("layer",0),this.setInt("layerNum",0))),this._rtWrapper}getEffect(){return this._drawWrapper.effect}_setEffect(S){this._drawWrapper.effect=S}getContent(){if(this._contentData&&this._frameId===this._contentUpdateId)return this._contentData;if(this._contentData){const S=this._contentData;S.then(C=>{this._contentData===S&&this._readContent(C)}).catch(()=>{})}else this._readContent();return this._contentData}_readContent(S){const C=S?this.readPixels(0,0,S):this.readPixels(0,0);this._contentData=C,this._contentUpdateId=this._frameId,C?.catch(()=>{this._contentData===C&&(this._contentData=null,this._contentUpdateId=-1)})}_createIndexBuffer(){const S=this._fullEngine,C=[];C.push(0),C.push(1),C.push(2),C.push(0),C.push(2),C.push(3),this._indexBuffer=S.createIndexBuffer(C)}_rebuild(){const S=this._vertexBuffers[A.PositionKind];S&&S._rebuild(),this._createIndexBuffer(),this.refreshRate===Cl.REFRESHRATE_RENDER_ONCE&&(this.refreshRate=Cl.REFRESHRATE_RENDER_ONCE)}reset(){this._drawWrapper.effect?.dispose(),this._drawWrapper.effect=null,this._cachedDefines=null}_getDefines(){return this.defines}executeWhenReady(S){if(this.isReady()){S(this);return}const C=this.getEffect();C&&C.executeWhenCompiled(()=>{S(this)})}isReady(){const S=this._fullEngine;if(this.nodeMaterialSource)return this._drawWrapper.effect?.isReady()??!1;if(!this._fragment)return!1;if(this._fallbackTextureUsed)return!0;if(!this._texture)return!1;const C=this._getDefines();if(this._drawWrapper.effect&&C===this._cachedDefines&&this._drawWrapper.effect.isReady())return!0;const p={vertex:"procedural",fragmentElement:this._fragment.fragmentElement,fragmentSource:this._fragment.fragmentSource,fragment:typeof this._fragment=="string"?this._fragment:void 0};return this._cachedDefines!==C&&(this._cachedDefines=C,this._drawWrapper.effect=S.createEffect(p,[A.PositionKind],this._uniforms,this._samplers,C,void 0,void 0,()=>{this._rtWrapper?.dispose(),this._rtWrapper=this._texture=null,this._contentData=null,this._contentUpdateId=-1,this._fallbackTexture&&(this._texture=this._fallbackTexture._texture,this._texture&&this._texture.incrementReferences()),this._fallbackTextureUsed=!0},void 0,this._shaderLanguage,async()=>{this._options.extraInitializationsAsync?this.shaderLanguage===1?await Promise.all([void 0,this._options.extraInitializationsAsync()]):await Promise.all([Promise.resolve().then(function(){return su}),this._options.extraInitializationsAsync()]):this.shaderLanguage===1?await void 0:await Promise.resolve().then(function(){return su})})),this._drawWrapper.effect.isReady()}resetRefreshCounter(){this._currentRefreshId=-1}setFragment(S){this._fragment=S}get refreshRate(){return this._refreshRate}set refreshRate(S){this._refreshRate=S,this.resetRefreshCounter()}_shouldRender(){return!this.isEnabled||!this.isReady()||!this._texture?(this._texture&&(this._texture.isReady=!1),!1):this._fallbackTextureUsed?!1:this._currentRefreshId===-1?(this._currentRefreshId=1,this._frameId++,!0):this.refreshRate===this._currentRefreshId?(this._currentRefreshId=1,this._frameId++,!0):(this._currentRefreshId++,!1)}getRenderSize(){return this._size}resize(S,C){if(this._fallbackTextureUsed||!this._rtWrapper||!this._texture)return;const p=this._texture.isCube;this._rtWrapper.dispose();const M=this._createRtWrapper(p,S,C,this._textureType);this._texture=M.texture,this._size=S,this._generateMipMaps=C,this._contentData=null,this._contentUpdateId=-1}_checkUniform(S){this._uniforms.indexOf(S)===-1&&this._uniforms.push(S)}setTexture(S,C){return this._samplers.indexOf(S)===-1&&this._samplers.push(S),this._textures[S]=C,this}setFloat(S,C){return this._checkUniform(S),this._floats[S]=C,this}setInt(S,C){return this._checkUniform(S),this._ints[S]=C,this}setFloats(S,C){return this._checkUniform(S),this._floatsArrays[S]=C,this}setColor3(S,C){return this._checkUniform(S),this._colors3[S]=C,this}setColor4(S,C){return this._checkUniform(S),this._colors4[S]=C,this}setVector2(S,C){return this._checkUniform(S),this._vectors2[S]=C,this}setVector3(S,C){return this._checkUniform(S),this._vectors3[S]=C,this}setVector4(S,C){return this._checkUniform(S),this._vectors4[S]=C,this}setMatrix(S,C){return this._checkUniform(S),this._matrices[S]=C,this}render(S){const C=this.getScene();if(!C)return;const p=this._fullEngine;if(p.enableEffect(this._drawWrapper),this.onBeforeGenerationObservable.notifyObservers(this),p.setState(!1),!this.nodeMaterialSource){for(const R in this._textures)this._drawWrapper.effect.setTexture(R,this._textures[R]);for(const R in this._ints)this._drawWrapper.effect.setInt(R,this._ints[R]);for(const R in this._floats)this._drawWrapper.effect.setFloat(R,this._floats[R]);for(const R in this._floatsArrays)this._drawWrapper.effect.setArray(R,this._floatsArrays[R]);for(const R in this._colors3)this._drawWrapper.effect.setColor3(R,this._colors3[R]);for(const R in this._colors4){const b=this._colors4[R];this._drawWrapper.effect.setFloat4(R,b.r,b.g,b.b,b.a)}for(const R in this._vectors2)this._drawWrapper.effect.setVector2(R,this._vectors2[R]);for(const R in this._vectors3)this._drawWrapper.effect.setVector3(R,this._vectors3[R]);for(const R in this._vectors4)this._drawWrapper.effect.setVector4(R,this._vectors4[R]);for(const R in this._matrices)this._drawWrapper.effect.setMatrix(R,this._matrices[R])}if(!this._texture||!this._rtWrapper)return;p._enableGPUDebugMarkers&&p._debugPushGroup?.(`procedural texture generation for ${this.name}`);const M=p.currentViewport;if(this.isCube)for(let R=0;R<6;R++)p.bindFramebuffer(this._rtWrapper,R,void 0,void 0,!0),p.bindBuffers(this._vertexBuffers,this._indexBuffer,this._drawWrapper.effect),this._drawWrapper.effect.setFloat("face",R),this.autoClear&&p.clear(C.clearColor,!0,!1,!1),p.drawElementsType(de.TriangleFillMode,0,6),p.unBindFramebuffer(this._rtWrapper,!0);else{let R=1;this._rtWrapper.is3D?R=this._rtWrapper.depth:this._rtWrapper.is2DArray&&(R=this._rtWrapper.layers);for(let b=0;b<R;b++){if(p.bindFramebuffer(this._rtWrapper,0,void 0,void 0,!0,0,b),p.bindBuffers(this._vertexBuffers,this._indexBuffer,this._drawWrapper.effect),this._rtWrapper.is3D||this._rtWrapper.is2DArray){this._drawWrapper.effect?.setFloat("layer",R!==1?b/(R-1):0),this._drawWrapper.effect?.setInt("layerNum",b);for(const D in this._textures)this._drawWrapper.effect.setTexture(D,this._textures[D])}this.autoClear&&p.clear(C.clearColor,!0,!1,!1),p.drawElementsType(de.TriangleFillMode,0,6),p.unBindFramebuffer(this._rtWrapper,!this._generateMipMaps)}}M&&p.setViewport(M),this.isCube&&p.generateMipMapsForCubemap(this._texture,!0),p._enableGPUDebugMarkers&&p._debugPopGroup?.(),this.onGenerated&&this.onGenerated(),this.onGeneratedObservable.notifyObservers(this)}clone(){const S=this.getSize(),C=new a(this.name,S.width,this._fragment,this.getScene(),this._fallbackTexture,this._generateMipMaps);return C.hasAlpha=this.hasAlpha,C.level=this.level,C.coordinatesMode=this.coordinatesMode,C}dispose(){const S=this.getScene();if(!S)return;const C=S.proceduralTextures.indexOf(this);C>=0&&S.proceduralTextures.splice(C,1);const p=this._vertexBuffers[A.PositionKind];p&&(p.dispose(),this._vertexBuffers[A.PositionKind]=null),this._indexBuffer&&this._fullEngine._releaseBuffer(this._indexBuffer)&&(this._indexBuffer=null),this.onGeneratedObservable.clear(),this.onBeforeGenerationObservable.clear(),this._rtWrapper&&(this._texture!==this._rtWrapper.texture&&this._rtWrapper.setTextures(null),this._rtWrapper.dispose(),this._rtWrapper=null,this._texture=null),super.dispose()}},(()=>{const m=typeof Symbol=="function"&&Symbol.metadata?Object.create(e[Symbol.metadata]??null):void 0;i=[k()],l=[k()],c=[k()],d=[k()],E=[k()],O(a,null,E,{kind:"getter",name:"refreshRate",static:!1,private:!1,access:{has:S=>"refreshRate"in S,get:S=>S.refreshRate},metadata:m},null,t),O(null,null,i,{kind:"field",name:"isEnabled",static:!1,private:!1,access:{has:S=>"isEnabled"in S,get:S=>S.isEnabled,set:(S,C)=>{S.isEnabled=C}},metadata:m},s,n),O(null,null,l,{kind:"field",name:"autoClear",static:!1,private:!1,access:{has:S=>"autoClear"in S,get:S=>S.autoClear,set:(S,C)=>{S.autoClear=C}},metadata:m},r,o),O(null,null,c,{kind:"field",name:"_generateMipMaps",static:!1,private:!1,access:{has:S=>"_generateMipMaps"in S,get:S=>S._generateMipMaps,set:(S,C)=>{S._generateMipMaps=C}},metadata:m},f,u),O(null,null,d,{kind:"field",name:"_size",static:!1,private:!1,access:{has:S=>"_size"in S,get:S=>S._size,set:(S,C)=>{S._size=C}},metadata:m},_,g),m&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:m})})(),a})();function cs(a){return!a.getTextureMatrix().isIdentity()}function Pc(a){if(a.length<=1)return!0;const e=a[0].getTextureMatrix();for(let t=1;t<a.length;t++)if(!e.equals(a[t].getTextureMatrix()))return!1;return!0}function n_(a,e,t,i){const s=e.map(t).find(l=>l);if(!s||e.every(l=>!t(l)||t(l).coordinatesIndex===s.coordinatesIndex))return e;const n=s.coordinatesIndex;return se.Warn(`${a}: input textures use different UV coordinates; keeping only textures using UV set ${n}.`),e.map(l=>{const r=t(l);return!r||r.coordinatesIndex===n?l:i(l)})}function xs(a,e,t){if(e.coordinatesIndex=a.coordinatesIndex,e.wrapU=a.wrapU,e.wrapV=a.wrapV,t){const i=a;e.uOffset=i.uOffset??0,e.vOffset=i.vOffset??0,e.uScale=i.uScale??1,e.vScale=i.vScale??1,e.uAng=i.uAng??0,e.vAng=i.vAng??0,e.wAng=i.wAng??0,e.uRotationCenter=i.uRotationCenter??.5,e.vRotationCenter=i.vRotationCenter??.5,e.wRotationCenter=i.wRotationCenter??.5,e.homogeneousRotationInUVTransform=i.homogeneousRotationInUVTransform??!1}}const r_="textureProcessor";var Bt;(function(a){a[a.Linear=0]="Linear",a[a.SRGB=1]="SRGB"})(Bt||(Bt={}));var Qt;(function(a){a[a.R=1]="R",a[a.G=2]="G",a[a.B=4]="B",a[a.A=8]="A",a[a.RGB=7]="RGB",a[a.RGBA=15]="RGBA"})(Qt||(Qt={}));var mt;(function(a){a[a.RGBA=0]="RGBA",a[a.R=1]="R",a[a.G=2]="G",a[a.B=3]="B",a[a.A=4]="A"})(mt||(mt={}));function a_(a){return{texture:null,factor:a}}function Gi(a,e,t,i){const s={texture:a,factor:e};return t&&(s.channel=t),s}function yt(a){return a.factor??new Oe(1,1,1,1)}function o_(a,e,t){return new Oe(a.r+(e.r-a.r)*t.r,a.g+(e.g-a.g)*t.g,a.b+(e.b-a.b)*t.b,a.a+(e.a-a.a)*t.a)}function Ms(a){let e=0,t=512;for(const i of a)if(i.texture){const s=i.texture.getSize(),n=Math.max(s.width,s.height);n>e&&(e=n,t=s.width===s.height?n:s)}return t}function Fc(a,e){return n_(`Texture processor '${a}'`,e,t=>t.texture,t=>({...t,texture:null}))}function Bc(a){switch(a){case mt.R:return"R";case mt.G:return"G";case mt.B:return"B";case mt.A:return"A";default:return""}}function Uc(a,e){return new Oe(e&Qt.R?a.r:0,e&Qt.G?a.g:0,e&Qt.B?a.b:0,e&Qt.A?a.a:1)}function Hi(a,e,t){const i=[];return a.texture&&(i.push(`OPERAND_${e}_TEXTURE`),t&&cs(a.texture)&&i.push(`OPERAND_${e}_MATRIX`),a.colorSpace&&i.push(`OPERAND_${e}_SRGB`),a.channel&&i.push(`OPERAND_${e}_CHANNEL_${Bc(a.channel)}`)),(a.factor!==void 0||!a.texture)&&i.push(`OPERAND_${e}_FACTOR`),i}function l_(a,e){const t=[];return a.texture&&(t.push("LERP_T_TEXTURE"),e&&cs(a.texture)&&t.push("LERP_T_MATRIX"),a.factor!==void 0&&t.push("LERP_T_FACTOR"),a.colorSpace&&t.push("LERP_T_SRGB"),a.channel&&t.push(`LERP_T_CHANNEL_${Bc(a.channel)}`)),t}function Xi(a,e,t,i,s){e.texture&&(a.setTexture(t,e.texture),s&&cs(e.texture)&&a.setMatrix(`${t}Matrix`,e.texture.getTextureMatrix())),(e.factor!==void 0||!e.texture)&&a.setColor4(i,yt(e))}function c_(a,e,t){e.texture?(a.setTexture("textureT",e.texture),t&&cs(e.texture)&&a.setMatrix("textureTMatrix",e.texture.getTextureMatrix()),e.factor!==void 0&&a.setColor4("factorT",e.factor)):a.setColor4("factorT",yt(e))}function bs(a,e,t,i,s=Bt.Linear,n){const l={type:n?.textureType??0,format:5,samplingMode:n?.samplingMode??2,generateDepthBuffer:!1,generateMipMaps:n?.generateMipMaps??!1,gammaSpace:s===Bt.SRGB,shaderLanguage:i.getEngine().isWebGPU?1:0,extraInitializationsAsync:async()=>{i.getEngine().isWebGPU?await Promise.all([void 0]):await Promise.all([Promise.resolve().then(function(){return km})])},skipSceneRegistration:!0},r=new s_(a,t,r_,i,l);return r.refreshRate=-1,r.defines=e.length>0?"#define "+e.join(`
#define `)+`
`:"",r}async function Ds(a){return await new Promise((e,t)=>{a.executeWhenReady(()=>{try{a.render(),e()}catch(i){t(i instanceof Error?i:new Error(String(i)))}})})}async function f_(a,e,t,i,s,n=Bt.Linear,l,r){if(!e.texture&&!t.texture&&!i.texture){const g=o_(yt(e),yt(t),yt(i));return{texture:null,factor:l?Uc(g,l):g}}[e,t,i]=Fc(a,[e,t,i]);const o=[];e.texture&&o.push(e.texture),t.texture&&o.push(t.texture),i.texture&&o.push(i.texture);const c=Pc(o),f=!c,u=["OP_LERP",...Hi(e,"A",f),...Hi(t,"B",f),...l_(i,f)];n==Bt.SRGB&&u.push("OUTPUT_SRGB");const d=bs(a,u,Ms([e,t,i]),s,n,r);Xi(d,e,"textureA","factorA",f),Xi(d,t,"textureB","factorB",f),c_(d,i,f);try{await Ds(d)}catch(g){throw e.dispose?.(),t.dispose?.(),i.dispose?.(),g}e.dispose?.(),t.dispose?.(),i.dispose?.(),xs(o[0],d,c);const _={texture:d,dispose:()=>d.dispose()};return n&&(_.colorSpace=n),_}async function u_(a,e,t,i=!1,s,n,l){if(!e.texture){const f=yt(e),u=i?Math.max(f.r,f.g,f.b,f.a):Math.max(f.r,f.g,f.b),d=new Oe(u,u,u,i?u:f.a);return{texture:null,factor:n?Uc(d,n):d}}const r=[...Hi(e,"A",!1),"OP_CHANNEL_MAX"];i&&r.push("CHANNEL_MAX_INCLUDE_ALPHA"),s&&r.push("OUTPUT_SRGB");const o=bs(a,r,Ms([e]),t,s,l);Xi(o,e,"textureA","factorA",!1);try{await Ds(o)}catch(f){throw e.dispose?.(),f}e.dispose?.(),xs(e.texture,o,!0);const c={texture:o,dispose:()=>o.dispose()};return s&&(c.colorSpace=s),c}async function h_(a,e,t,i){if([e,t]=Fc(a,[e,t]),!e.texture&&!t.texture){const s=yt(e).r,n=yt(t).r,l=s*(1-n),r=s*n,o=1-s+r,c=o>1e-5?r/o:0;return e.dispose?.(),t.dispose?.(),{transmission:{texture:null,factor:new Oe(l,l,l,l)},subsurface:{texture:null,factor:new Oe(c,c,c,c)}}}try{const s=await wc(`${a}_transWeight`,"OP_THIN_WALLED_TRANSMISSION_WEIGHT",e,t,i);try{const n=await wc(`${a}_subWeight`,"OP_THIN_WALLED_SUBSURFACE_WEIGHT",e,t,i);return{transmission:s,subsurface:n}}catch(n){throw s.dispose?.(),n}}finally{e.dispose?.(),t.dispose?.()}}async function wc(a,e,t,i,s){const n=[];t.texture&&n.push(t.texture),i.texture&&n.push(i.texture);const l=Pc(n),r=!l,o=[e,...Hi(t,"A",r),...Hi(i,"B",r)],c=bs(a,o,Ms([t,i]),s);Xi(c,t,"textureA","factorA",r),Xi(c,i,"textureB","factorB",r);try{await Ds(c)}catch(f){throw c.dispose(),f}return xs(n[0],c,l),{texture:c,dispose:()=>c.dispose()}}const d_=new RegExp("^([gimus]+)!");class Ot{get _bindsOnEachDraw(){const e=this._activePlugins;for(let t=0;t<e.length;t++)if(e[t].registerForExtraEvents||!e[t]._bindsMaterialValuesOnly)return!0;return!1}constructor(e){this._plugins=[],this._activePlugins=[],this._activePluginsForExtraEvents=[],this._material=e,this._scene=e.getScene(),this._engine=this._scene.getEngine()}_addPlugin(e){for(let s=0;s<this._plugins.length;++s)if(this._plugins[s].name===e.name)return!1;if(this._material._uniformBufferLayoutBuilt&&(this._material.resetDrawCache(),this._material._createUniformBuffer()),!e.isCompatible(this._material.shaderLanguage))throw`The plugin "${e.name}" can't be added to the material "${this._material.name}" because the plugin is not compatible with the shader language of the material.`;const t=e.getClassName();Ot._MaterialPluginClassToMainDefine[t]||(Ot._MaterialPluginClassToMainDefine[t]="MATERIALPLUGIN_"+ ++Ot._MaterialPluginCounter),this._material._callbackPluginEventGeneric=(s,n)=>this._handlePluginEvent(s,n),this._plugins.push(e),this._plugins.sort((s,n)=>s.priority-n.priority),this._codeInjectionPoints={};const i={};for(const s of this._plugins)i[Ot._MaterialPluginClassToMainDefine[s.getClassName()]]={type:"boolean",default:!0},s.collectDefines(i),this._collectPointNames("vertex",s.getCustomCode("vertex",this._material.shaderLanguage)),this._collectPointNames("fragment",s.getCustomCode("fragment",this._material.shaderLanguage));return this._defineNamesFromPlugins=i,!0}_activatePlugin(e){this._activePlugins.indexOf(e)===-1&&(this._activePlugins.push(e),this._activePlugins.sort((t,i)=>t.priority-i.priority),this._material._callbackPluginEventIsReadyForSubMesh=this._handlePluginEventIsReadyForSubMesh.bind(this),this._material._callbackPluginEventPrepareDefinesBeforeAttributes=this._handlePluginEventPrepareDefinesBeforeAttributes.bind(this),this._material._callbackPluginEventPrepareDefines=this._handlePluginEventPrepareDefines.bind(this),this._material._callbackPluginEventBindForSubMesh=this._handlePluginEventBindForSubMesh.bind(this),e.registerForExtraEvents&&(this._activePluginsForExtraEvents.push(e),this._activePluginsForExtraEvents.sort((t,i)=>t.priority-i.priority),this._material._callbackPluginEventHasRenderTargetTextures=this._handlePluginEventHasRenderTargetTextures.bind(this),this._material._callbackPluginEventFillRenderTargetTextures=this._handlePluginEventFillRenderTargetTextures.bind(this),this._material._callbackPluginEventHardBindForSubMesh=this._handlePluginEventHardBindForSubMesh.bind(this)))}getPlugin(e){for(let t=0;t<this._plugins.length;++t)if(this._plugins[t].name===e)return this._plugins[t];return null}_handlePluginEventIsReadyForSubMesh(e){let t=!0;for(const i of this._activePlugins)t=t&&i.isReadyForSubMesh(e.defines,this._scene,this._engine,e.subMesh);e.isReadyForSubMesh=t}_handlePluginEventPrepareDefinesBeforeAttributes(e){for(const t of this._activePlugins)t.prepareDefinesBeforeAttributes(e.defines,this._scene,e.mesh)}_handlePluginEventPrepareDefines(e){for(const t of this._activePlugins)t.prepareDefines(e.defines,this._scene,e.mesh)}_handlePluginEventHardBindForSubMesh(e){for(const t of this._activePluginsForExtraEvents)t.hardBindForSubMesh(this._material._uniformBuffer,this._scene,this._engine,e.subMesh)}_handlePluginEventBindForSubMesh(e){for(const t of this._activePlugins)t.bindForSubMesh(this._material._uniformBuffer,this._scene,this._engine,e.subMesh)}_handlePluginEventHasRenderTargetTextures(e){let t=!1;for(const i of this._activePluginsForExtraEvents)if(t=i.hasRenderTargetTextures(),t)break;e.hasRenderTargetTextures=t}_handlePluginEventFillRenderTargetTextures(e){for(const t of this._activePluginsForExtraEvents)t.fillRenderTargetTextures(e.renderTargets)}_handlePluginEvent(e,t){switch(e){case 512:{const i=t;for(const s of this._activePlugins)s.getActiveTextures(i.activeTextures);break}case 256:{const i=t;for(const s of this._activePlugins)s.getAnimatables(i.animatables);break}case 1024:{const i=t;let s=!1;for(const n of this._activePlugins)if(s=n.hasTexture(i.texture),s)break;i.hasTexture=s;break}case 2:{const i=t;for(const s of this._plugins)s.dispose(i.forceDisposeTextures);break}case 4:{const i=t;i.defineNames=this._defineNamesFromPlugins;break}case 128:{const i=t;for(const s of this._activePlugins)i.fallbackRank=s.addFallbacks(i.defines,i.fallbacks,i.fallbackRank),s.getAttributes(i.attributes,this._scene,i.mesh);this._uniformList.length>0&&i.uniforms.push(...this._uniformList),this._samplerList.length>0&&i.samplers.push(...this._samplerList),this._uboList.length>0&&i.uniformBuffersNames.push(...this._uboList),i.customCode=this._injectCustomCode(i,i.customCode);break}case 8:{const i=t,s=[],n=[],l=[];this._uniformList=[],this._samplerList=[],this._uboList=[];const r=this._material.shaderLanguage===1;for(const o of this._plugins){const c=o.getUniforms(this._material.shaderLanguage);if(c){if(c.ubo)for(const f of c.ubo){if(f.size&&f.type){const u=f.arraySize??0;if(i.ubo.addUniform(f.name,f.size,u),r){let d;switch(f.type){case"mat4":d="mat4x4f";break;case"float":d="f32";break;default:d=`${f.type}f`;break}u>0?s.push(`uniform ${f.name}: array<${d}, ${u}>;
`):s.push(`uniform ${f.name}: ${d};
`)}else s.push(`${f.type} ${f.name}${u>0?`[${u}]`:""};
`)}this._uniformList.push(f.name)}c.vertex&&n.push(c.vertex+`
`),c.fragment&&l.push(c.fragment+`
`),c.externalUniforms&&this._uniformList.push(...c.externalUniforms)}o.getSamplers(this._samplerList),o.getUniformBuffersNames(this._uboList)}this._uboDeclaration=s.join(""),this._vertexDeclaration=n.join(""),this._fragmentDeclaration=l.join("");break}}}_collectPointNames(e,t){if(t)for(const i in t)this._codeInjectionPoints[e]||(this._codeInjectionPoints[e]={}),this._codeInjectionPoints[e][i]=!0}_injectCustomCode(e,t){return(i,s)=>{t&&(s=t(i,s)),this._uboDeclaration&&(s=s.replace("#define ADDITIONAL_UBO_DECLARATION",this._uboDeclaration)),this._vertexDeclaration&&(s=s.replace("#define ADDITIONAL_VERTEX_DECLARATION",this._vertexDeclaration)),this._fragmentDeclaration&&(s=s.replace("#define ADDITIONAL_FRAGMENT_DECLARATION",this._fragmentDeclaration));const n=this._codeInjectionPoints?.[i];if(!n)return s;let l=null;for(let r in n){let o="";for(const c of this._activePlugins){const f=this._material.shaderLanguage;let u=c.getCustomCode(i,f)?.[r];u&&(c.resolveIncludes&&(l===null&&(l={defines:[],indexParameters:e.indexParameters,isFragment:!1,shouldUseHighPrecisionShader:this._engine._shouldUseHighPrecisionShader,processor:void 0,supportsUniformBuffers:this._engine.supportsUniformBuffers,shadersRepository:N.GetShadersRepository(f),includesShadersStore:N.GetIncludesShadersStore(f),version:void 0,platformName:this._engine.shaderPlatformName,processingContext:void 0,isNDCHalfZRange:this._engine.isNDCHalfZRange,useReverseDepthBuffer:this._engine.useReverseDepthBuffer,processCodeAfterIncludes:void 0}),l.isFragment=i==="fragment",rh(u,l,d=>u=d)),o+=u+`
`)}if(o.length>0)if(r.charAt(0)==="!"){r=r.substring(1);let c="g";if(r.charAt(0)==="!")c="",r=r.substring(1);else{const d=d_.exec(r);d&&d.length>=2&&(c=d[1],r=r.substring(c.length+1))}c.indexOf("g")<0&&(c+="g");const f=new RegExp(r,c);let u=f.exec(s);for(;u!==null;){const{index:d}=u,_=__(o,u);s=s.substring(0,d)+_+s.substring(d+u[0].length),f.lastIndex=d+_.length,u=f.exec(s)}}else{const c="#define "+r;s=s.replace(c,`
`+o+`
`+c)}}return s}}}Ot._MaterialPluginClassToMainDefine={},Ot._MaterialPluginCounter=0;function __(a,e){return a.replace(/\$(\d+)/g,(t,i)=>{const s=Number(i);return s<e.length?e[s]:""})}let Ut=(()=>{var a;let e,t=[],i=[],s,n=[],l=[],r,o=[],c=[],f,u=[],d=[];return a=class{isCompatible(g){return g===0}_enable(g){g&&this._pluginManager._activatePlugin(this)}constructor(g,E,m,S,C=!0,p=!1,M=!1){this.name=v(this,t,void 0),this.priority=(v(this,i),v(this,n,500)),this.resolveIncludes=(v(this,l),v(this,o,!1)),this.registerForExtraEvents=(v(this,c),v(this,u,!1)),this._bindsMaterialValuesOnly=(v(this,d),!1),this.doNotSerialize=!1,this._material=g,this.name=E,this.priority=m,this.resolveIncludes=M,g.pluginManager||(g.pluginManager=new Ot(g),g.onDisposeObservable.add(()=>{g.pluginManager=void 0})),this._pluginDefineNames=S,this._pluginManager=g.pluginManager,C&&this._pluginManager._addPlugin(this),p&&this._enable(!0),this.markAllDefinesAsDirty=g._dirtyCallbacks[127]}getClassName(){return"MaterialPluginBase"}isReadyForSubMesh(g,E,m,S){return!0}hardBindForSubMesh(g,E,m,S){}bindForSubMesh(g,E,m,S){}dispose(g){}getCustomCode(g,E=0){return null}collectDefines(g){if(this._pluginDefineNames)for(const E of Object.keys(this._pluginDefineNames)){if(E[0]==="_")continue;const m=typeof this._pluginDefineNames[E];g[E]={type:m==="number"?"number":m==="string"?"string":m==="boolean"?"boolean":"object",default:this._pluginDefineNames[E]}}}prepareDefinesBeforeAttributes(g,E,m){}prepareDefines(g,E,m){}hasTexture(g){return!1}hasRenderTargetTextures(){return!1}fillRenderTargetTextures(g){}getActiveTextures(g){}getAnimatables(g){}addFallbacks(g,E,m){return m}getSamplers(g){}getAttributes(g,E,m){}getUniformBuffersNames(g){}getUniforms(g=0){return{}}copyTo(g){Ze.Clone(()=>g,this)}serialize(){return Ze.Serialize(this)}parse(g,E,m){Ze.Parse(()=>this,g,E,m)}},(()=>{const _=typeof Symbol=="function"&&Symbol.metadata?Object.create(null):void 0;e=[k()],s=[k()],r=[k()],f=[k()],O(null,null,e,{kind:"field",name:"name",static:!1,private:!1,access:{has:g=>"name"in g,get:g=>g.name,set:(g,E)=>{g.name=E}},metadata:_},t,i),O(null,null,s,{kind:"field",name:"priority",static:!1,private:!1,access:{has:g=>"priority"in g,get:g=>g.priority,set:(g,E)=>{g.priority=E}},metadata:_},n,l),O(null,null,r,{kind:"field",name:"resolveIncludes",static:!1,private:!1,access:{has:g=>"resolveIncludes"in g,get:g=>g.resolveIncludes,set:(g,E)=>{g.resolveIncludes=E}},metadata:_},o,c),O(null,null,f,{kind:"field",name:"registerForExtraEvents",static:!1,private:!1,access:{has:g=>"registerForExtraEvents"in g,get:g=>g.registerForExtraEvents,set:(g,E)=>{g.registerForExtraEvents=E}},metadata:_},u,d),_&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:_})})(),a})();class m_ extends Nt{constructor(){super(...arguments),this.BRDF_V_HEIGHT_CORRELATED=!1,this.MS_BRDF_ENERGY_CONSERVATION=!1,this.SPHERICAL_HARMONICS=!1,this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION=!1,this.MIX_IBL_RADIANCE_WITH_IRRADIANCE=!0,this.LEGACY_SPECULAR_ENERGY_CONSERVATION=!1,this.BASE_DIFFUSE_MODEL=0,this.DIELECTRIC_SPECULAR_MODEL=0,this.CONDUCTOR_SPECULAR_MODEL=0}}let g_=(()=>{var a,e,t,i,s,n,l,r,o,c;let f=Ut,u,d=[],_=[],g,E=[],m=[],S,C=[],p=[],M,R=[],b=[],D,L=[],H=[],B,F=[],j=[],ce,Ce=[],Le=[],Pe,De=[],Ne=[],be,ne=[],U=[];return a=class extends f{get useEnergyConservation(){return X(this,e,"f")}set useEnergyConservation(P){W(this,e,P,"f")}get useSmithVisibilityHeightCorrelated(){return X(this,t,"f")}set useSmithVisibilityHeightCorrelated(P){W(this,t,P,"f")}get useSphericalHarmonics(){return X(this,i,"f")}set useSphericalHarmonics(P){W(this,i,P,"f")}get useSpecularGlossinessInputEnergyConservation(){return X(this,s,"f")}set useSpecularGlossinessInputEnergyConservation(P){W(this,s,P,"f")}get mixIblRadianceWithIrradiance(){return X(this,n,"f")}set mixIblRadianceWithIrradiance(P){W(this,n,P,"f")}get useLegacySpecularEnergyConservation(){return X(this,l,"f")}set useLegacySpecularEnergyConservation(P){W(this,l,P,"f")}get baseDiffuseModel(){return X(this,r,"f")}set baseDiffuseModel(P){W(this,r,P,"f")}get dielectricSpecularModel(){return X(this,o,"f")}set dielectricSpecularModel(P){W(this,o,P,"f")}get conductorSpecularModel(){return X(this,c,"f")}set conductorSpecularModel(P){W(this,c,P,"f")}_markAllSubMeshesAsMiscDirty(){this._internalMarkAllSubMeshesAsMiscDirty()}isCompatible(){return!0}constructor(P,q=!0){super(P,"PBRBRDF",90,new m_,q),this._useEnergyConservation=a.DEFAULT_USE_ENERGY_CONSERVATION,e.set(this,v(this,d,a.DEFAULT_USE_ENERGY_CONSERVATION)),this._useSmithVisibilityHeightCorrelated=(v(this,_),a.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED),t.set(this,v(this,E,a.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED)),this._useSphericalHarmonics=(v(this,m),a.DEFAULT_USE_SPHERICAL_HARMONICS),i.set(this,v(this,C,a.DEFAULT_USE_SPHERICAL_HARMONICS)),this._useSpecularGlossinessInputEnergyConservation=(v(this,p),a.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION),s.set(this,v(this,R,a.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION)),this._mixIblRadianceWithIrradiance=(v(this,b),a.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE),n.set(this,v(this,L,a.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE)),this._useLegacySpecularEnergyConservation=(v(this,H),a.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION),l.set(this,v(this,F,a.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION)),this._baseDiffuseModel=(v(this,j),a.DEFAULT_DIFFUSE_MODEL),r.set(this,v(this,Ce,a.DEFAULT_DIFFUSE_MODEL)),this._dielectricSpecularModel=(v(this,Le),a.DEFAULT_DIELECTRIC_SPECULAR_MODEL),o.set(this,v(this,De,a.DEFAULT_DIELECTRIC_SPECULAR_MODEL)),this._conductorSpecularModel=(v(this,Ne),a.DEFAULT_CONDUCTOR_SPECULAR_MODEL),c.set(this,v(this,ne,a.DEFAULT_CONDUCTOR_SPECULAR_MODEL)),this._internalMarkAllSubMeshesAsMiscDirty=v(this,U),this._bindsMaterialValuesOnly=!0,this._internalMarkAllSubMeshesAsMiscDirty=P._dirtyCallbacks[16],this._enable(!0)}prepareDefines(P){P.BRDF_V_HEIGHT_CORRELATED=this._useSmithVisibilityHeightCorrelated,P.MS_BRDF_ENERGY_CONSERVATION=this._useEnergyConservation&&this._useSmithVisibilityHeightCorrelated,P.SPHERICAL_HARMONICS=this._useSphericalHarmonics,P.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION=this._useSpecularGlossinessInputEnergyConservation,P.MIX_IBL_RADIANCE_WITH_IRRADIANCE=this._mixIblRadianceWithIrradiance&&!this._material._disableLighting,P.LEGACY_SPECULAR_ENERGY_CONSERVATION=this._useLegacySpecularEnergyConservation,P.BASE_DIFFUSE_MODEL=this._baseDiffuseModel,P.DIELECTRIC_SPECULAR_MODEL=this._dielectricSpecularModel,P.CONDUCTOR_SPECULAR_MODEL=this._conductorSpecularModel}getClassName(){return"PBRBRDFConfiguration"}},e=new WeakMap,t=new WeakMap,i=new WeakMap,s=new WeakMap,n=new WeakMap,l=new WeakMap,r=new WeakMap,o=new WeakMap,c=new WeakMap,(()=>{const x=typeof Symbol=="function"&&Symbol.metadata?Object.create(f[Symbol.metadata]??null):void 0;u=[k(),z("_markAllSubMeshesAsMiscDirty")],g=[k(),z("_markAllSubMeshesAsMiscDirty")],S=[k(),z("_markAllSubMeshesAsMiscDirty")],M=[k(),z("_markAllSubMeshesAsMiscDirty")],D=[k(),z("_markAllSubMeshesAsMiscDirty")],B=[k(),z("_markAllSubMeshesAsMiscDirty")],ce=[k("baseDiffuseModel"),z("_markAllSubMeshesAsMiscDirty")],Pe=[k("dielectricSpecularModel"),z("_markAllSubMeshesAsMiscDirty")],be=[k("conductorSpecularModel"),z("_markAllSubMeshesAsMiscDirty")],O(a,null,u,{kind:"accessor",name:"useEnergyConservation",static:!1,private:!1,access:{has:P=>"useEnergyConservation"in P,get:P=>P.useEnergyConservation,set:(P,q)=>{P.useEnergyConservation=q}},metadata:x},d,_),O(a,null,g,{kind:"accessor",name:"useSmithVisibilityHeightCorrelated",static:!1,private:!1,access:{has:P=>"useSmithVisibilityHeightCorrelated"in P,get:P=>P.useSmithVisibilityHeightCorrelated,set:(P,q)=>{P.useSmithVisibilityHeightCorrelated=q}},metadata:x},E,m),O(a,null,S,{kind:"accessor",name:"useSphericalHarmonics",static:!1,private:!1,access:{has:P=>"useSphericalHarmonics"in P,get:P=>P.useSphericalHarmonics,set:(P,q)=>{P.useSphericalHarmonics=q}},metadata:x},C,p),O(a,null,M,{kind:"accessor",name:"useSpecularGlossinessInputEnergyConservation",static:!1,private:!1,access:{has:P=>"useSpecularGlossinessInputEnergyConservation"in P,get:P=>P.useSpecularGlossinessInputEnergyConservation,set:(P,q)=>{P.useSpecularGlossinessInputEnergyConservation=q}},metadata:x},R,b),O(a,null,D,{kind:"accessor",name:"mixIblRadianceWithIrradiance",static:!1,private:!1,access:{has:P=>"mixIblRadianceWithIrradiance"in P,get:P=>P.mixIblRadianceWithIrradiance,set:(P,q)=>{P.mixIblRadianceWithIrradiance=q}},metadata:x},L,H),O(a,null,B,{kind:"accessor",name:"useLegacySpecularEnergyConservation",static:!1,private:!1,access:{has:P=>"useLegacySpecularEnergyConservation"in P,get:P=>P.useLegacySpecularEnergyConservation,set:(P,q)=>{P.useLegacySpecularEnergyConservation=q}},metadata:x},F,j),O(a,null,ce,{kind:"accessor",name:"baseDiffuseModel",static:!1,private:!1,access:{has:P=>"baseDiffuseModel"in P,get:P=>P.baseDiffuseModel,set:(P,q)=>{P.baseDiffuseModel=q}},metadata:x},Ce,Le),O(a,null,Pe,{kind:"accessor",name:"dielectricSpecularModel",static:!1,private:!1,access:{has:P=>"dielectricSpecularModel"in P,get:P=>P.dielectricSpecularModel,set:(P,q)=>{P.dielectricSpecularModel=q}},metadata:x},De,Ne),O(a,null,be,{kind:"accessor",name:"conductorSpecularModel",static:!1,private:!1,access:{has:P=>"conductorSpecularModel"in P,get:P=>P.conductorSpecularModel,set:(P,q)=>{P.conductorSpecularModel=q}},metadata:x},ne,U),x&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:x})})(),a.DEFAULT_USE_ENERGY_CONSERVATION=!0,a.DEFAULT_USE_SMITH_VISIBILITY_HEIGHT_CORRELATED=!0,a.DEFAULT_USE_SPHERICAL_HARMONICS=!0,a.DEFAULT_USE_SPECULAR_GLOSSINESS_INPUT_ENERGY_CONSERVATION=!0,a.DEFAULT_MIX_IBL_RADIANCE_WITH_IRRADIANCE=!0,a.DEFAULT_USE_LEGACY_SPECULAR_ENERGY_CONSERVATION=!0,a.DEFAULT_DIFFUSE_MODEL=0,a.DEFAULT_DIELECTRIC_SPECULAR_MODEL=0,a.DEFAULT_CONDUCTOR_SPECULAR_MODEL=0,a})();class p_ extends Nt{constructor(){super(...arguments),this.CLEARCOAT=!1,this.CLEARCOAT_DEFAULTIOR=!1,this.CLEARCOAT_TEXTURE=!1,this.CLEARCOAT_TEXTURE_ROUGHNESS=!1,this.CLEARCOAT_TEXTUREDIRECTUV=0,this.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV=0,this.CLEARCOAT_BUMP=!1,this.CLEARCOAT_BUMPDIRECTUV=0,this.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE=!1,this.CLEARCOAT_REMAP_F0=!1,this.CLEARCOAT_TINT=!1,this.CLEARCOAT_TINT_TEXTURE=!1,this.CLEARCOAT_TINT_TEXTUREDIRECTUV=0,this.CLEARCOAT_TINT_GAMMATEXTURE=!1}}let E_=(()=>{var a,e,t,i,s,n,l,r,o,c;let f=Ut,u,d=[],_=[],g,E=[],m=[],S,C=[],p=[],M,R=[],b=[],D,L=[],H=[],B,F=[],j=[],ce,Ce=[],Le=[],Pe,De=[],Ne=[],be,ne=[],U=[],x,P=[],q=[],ie,ae=[],_e=[],Be,Fe=[],rt=[],at,ot=[],lt=[],ct,ft=[],ut=[];return a=class extends f{get isEnabled(){return X(this,e,"f")}set isEnabled(y){W(this,e,y,"f")}get indexOfRefraction(){return X(this,t,"f")}set indexOfRefraction(y){W(this,t,y,"f")}get texture(){return X(this,i,"f")}set texture(y){W(this,i,y,"f")}get useRoughnessFromMainTexture(){return X(this,s,"f")}set useRoughnessFromMainTexture(y){W(this,s,y,"f")}get textureRoughness(){return X(this,n,"f")}set textureRoughness(y){W(this,n,y,"f")}get remapF0OnInterfaceChange(){return X(this,l,"f")}set remapF0OnInterfaceChange(y){W(this,l,y,"f")}get bumpTexture(){return X(this,r,"f")}set bumpTexture(y){W(this,r,y,"f")}get isTintEnabled(){return X(this,o,"f")}set isTintEnabled(y){W(this,o,y,"f")}get tintTexture(){return X(this,c,"f")}set tintTexture(y){W(this,c,y,"f")}_markAllSubMeshesAsTexturesDirty(){this._enable(this._isEnabled),this._internalMarkAllSubMeshesAsTexturesDirty()}isCompatible(){return!0}constructor(y,ee=!0){super(y,"PBRClearCoat",100,new p_,ee),this._isEnabled=!1,e.set(this,v(this,d,!1)),this.intensity=(v(this,_),v(this,E,1)),this.roughness=(v(this,m),v(this,C,0)),this._indexOfRefraction=(v(this,p),a._DefaultIndexOfRefraction),t.set(this,v(this,R,a._DefaultIndexOfRefraction)),this._texture=(v(this,b),null),i.set(this,v(this,L,null)),this._useRoughnessFromMainTexture=(v(this,H),!0),s.set(this,v(this,F,!0)),this._textureRoughness=(v(this,j),null),n.set(this,v(this,Ce,null)),this._remapF0OnInterfaceChange=(v(this,Le),!0),l.set(this,v(this,De,!0)),this._bumpTexture=(v(this,Ne),null),r.set(this,v(this,ne,null)),this._isTintEnabled=(v(this,U),!1),o.set(this,v(this,P,!1)),this.tintColor=(v(this,q),v(this,ae,oe.White())),this.tintColorAtDistance=(v(this,_e),v(this,Fe,1)),this.tintThickness=(v(this,rt),v(this,ot,1)),this._tintTexture=(v(this,lt),null),c.set(this,v(this,ft,null)),this._internalMarkAllSubMeshesAsTexturesDirty=v(this,ut),this._bindsMaterialValuesOnly=!0,this._internalMarkAllSubMeshesAsTexturesDirty=y._dirtyCallbacks[1]}isReadyForSubMesh(y,ee,xe){if(!this._isEnabled)return!0;const Ue=this._material._disableBumpMap;return!(y._areTexturesDirty&&ee.texturesEnabled&&(this._texture&&Y.ClearCoatTextureEnabled&&!this._texture.isReadyOrNotBlocking()||this._textureRoughness&&Y.ClearCoatTextureEnabled&&!this._textureRoughness.isReadyOrNotBlocking()||xe.getCaps().standardDerivatives&&this._bumpTexture&&Y.ClearCoatBumpTextureEnabled&&!Ue&&!this._bumpTexture.isReady()||this._isTintEnabled&&this._tintTexture&&Y.ClearCoatTintTextureEnabled&&!this._tintTexture.isReadyOrNotBlocking()))}prepareDefinesBeforeAttributes(y,ee){this._isEnabled?(y.CLEARCOAT=!0,y.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE=this._useRoughnessFromMainTexture,y.CLEARCOAT_REMAP_F0=this._remapF0OnInterfaceChange,y._areTexturesDirty&&ee.texturesEnabled&&(this._texture&&Y.ClearCoatTextureEnabled?Ae(this._texture,y,"CLEARCOAT_TEXTURE"):y.CLEARCOAT_TEXTURE=!1,this._textureRoughness&&Y.ClearCoatTextureEnabled?Ae(this._textureRoughness,y,"CLEARCOAT_TEXTURE_ROUGHNESS"):y.CLEARCOAT_TEXTURE_ROUGHNESS=!1,this._bumpTexture&&Y.ClearCoatBumpTextureEnabled?Ae(this._bumpTexture,y,"CLEARCOAT_BUMP"):y.CLEARCOAT_BUMP=!1,y.CLEARCOAT_DEFAULTIOR=this._indexOfRefraction===a._DefaultIndexOfRefraction,this._isTintEnabled?(y.CLEARCOAT_TINT=!0,this._tintTexture&&Y.ClearCoatTintTextureEnabled?(Ae(this._tintTexture,y,"CLEARCOAT_TINT_TEXTURE"),y.CLEARCOAT_TINT_GAMMATEXTURE=this._tintTexture.gammaSpace):y.CLEARCOAT_TINT_TEXTURE=!1):(y.CLEARCOAT_TINT=!1,y.CLEARCOAT_TINT_TEXTURE=!1))):(y.CLEARCOAT=!1,y.CLEARCOAT_TEXTURE=!1,y.CLEARCOAT_TEXTURE_ROUGHNESS=!1,y.CLEARCOAT_BUMP=!1,y.CLEARCOAT_TINT=!1,y.CLEARCOAT_TINT_TEXTURE=!1,y.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE=!1,y.CLEARCOAT_DEFAULTIOR=!1,y.CLEARCOAT_TEXTUREDIRECTUV=0,y.CLEARCOAT_TEXTURE_ROUGHNESSDIRECTUV=0,y.CLEARCOAT_BUMPDIRECTUV=0,y.CLEARCOAT_REMAP_F0=!1,y.CLEARCOAT_TINT_TEXTUREDIRECTUV=0,y.CLEARCOAT_TINT_GAMMATEXTURE=!1)}bindForSubMesh(y,ee,xe,Ue){if(!this._isEnabled)return;const ke=Ue.materialDefines,Rt=this._material.isFrozen,gt=this._material._disableBumpMap,pt=this._material._invertNormalMapX,Et=this._material._invertNormalMapY;if(!y.useUbo||!Rt||!y.isSync){(this._texture||this._textureRoughness)&&Y.ClearCoatTextureEnabled&&(y.updateFloat4("vClearCoatInfos",this._texture?.coordinatesIndex??0,this._texture?.level??0,this._textureRoughness?.coordinatesIndex??0,this._textureRoughness?.level??0),this._texture&&Ie(this._texture,y,"clearCoat"),this._textureRoughness&&!ke.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE&&Ie(this._textureRoughness,y,"clearCoatRoughness")),this._bumpTexture&&xe.getCaps().standardDerivatives&&Y.ClearCoatTextureEnabled&&!gt&&(y.updateFloat2("vClearCoatBumpInfos",this._bumpTexture.coordinatesIndex,this._bumpTexture.level),Ie(this._bumpTexture,y,"clearCoatBump"),ee._mirroredCameraPosition?y.updateFloat2("vClearCoatTangentSpaceParams",pt?1:-1,Et?1:-1):y.updateFloat2("vClearCoatTangentSpaceParams",pt?-1:1,Et?-1:1)),this._tintTexture&&Y.ClearCoatTintTextureEnabled&&(y.updateFloat2("vClearCoatTintInfos",this._tintTexture.coordinatesIndex,this._tintTexture.level),Ie(this._tintTexture,y,"clearCoatTint")),y.updateFloat2("vClearCoatParams",this.intensity,this.roughness);const Tt=1-this._indexOfRefraction,At=1+this._indexOfRefraction,Ct=Math.pow(-Tt/At,2),xt=1/this._indexOfRefraction;y.updateFloat4("vClearCoatRefractionParams",Ct,xt,Tt,At),this._isTintEnabled&&(y.updateFloat4("vClearCoatTintParams",this.tintColor.r,this.tintColor.g,this.tintColor.b,Math.max(1e-5,this.tintThickness)),y.updateFloat("clearCoatColorAtDistance",Math.max(1e-5,this.tintColorAtDistance)))}ee.texturesEnabled&&(this._texture&&Y.ClearCoatTextureEnabled&&y.setTexture("clearCoatSampler",this._texture),this._textureRoughness&&!ke.CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE&&Y.ClearCoatTextureEnabled&&y.setTexture("clearCoatRoughnessSampler",this._textureRoughness),this._bumpTexture&&xe.getCaps().standardDerivatives&&Y.ClearCoatBumpTextureEnabled&&!gt&&y.setTexture("clearCoatBumpSampler",this._bumpTexture),this._isTintEnabled&&this._tintTexture&&Y.ClearCoatTintTextureEnabled&&y.setTexture("clearCoatTintSampler",this._tintTexture))}hasTexture(y){return this._texture===y||this._textureRoughness===y||this._bumpTexture===y||this._tintTexture===y}getActiveTextures(y){this._texture&&y.push(this._texture),this._textureRoughness&&y.push(this._textureRoughness),this._bumpTexture&&y.push(this._bumpTexture),this._tintTexture&&y.push(this._tintTexture)}getAnimatables(y){this._texture&&this._texture.animations&&this._texture.animations.length>0&&y.push(this._texture),this._textureRoughness&&this._textureRoughness.animations&&this._textureRoughness.animations.length>0&&y.push(this._textureRoughness),this._bumpTexture&&this._bumpTexture.animations&&this._bumpTexture.animations.length>0&&y.push(this._bumpTexture),this._tintTexture&&this._tintTexture.animations&&this._tintTexture.animations.length>0&&y.push(this._tintTexture)}dispose(y){y&&(this._texture?.dispose(),this._textureRoughness?.dispose(),this._bumpTexture?.dispose(),this._tintTexture?.dispose())}getClassName(){return"PBRClearCoatConfiguration"}addFallbacks(y,ee,xe){return y.CLEARCOAT_BUMP&&ee.addFallback(xe++,"CLEARCOAT_BUMP"),y.CLEARCOAT_TINT&&ee.addFallback(xe++,"CLEARCOAT_TINT"),y.CLEARCOAT&&ee.addFallback(xe++,"CLEARCOAT"),xe}getSamplers(y){y.push("clearCoatSampler","clearCoatRoughnessSampler","clearCoatBumpSampler","clearCoatTintSampler")}getUniforms(){return{ubo:[{name:"vClearCoatParams",size:2,type:"vec2"},{name:"vClearCoatRefractionParams",size:4,type:"vec4"},{name:"vClearCoatInfos",size:4,type:"vec4"},{name:"clearCoatMatrix",size:16,type:"mat4"},{name:"clearCoatRoughnessMatrix",size:16,type:"mat4"},{name:"vClearCoatBumpInfos",size:2,type:"vec2"},{name:"vClearCoatTangentSpaceParams",size:2,type:"vec2"},{name:"clearCoatBumpMatrix",size:16,type:"mat4"},{name:"vClearCoatTintParams",size:4,type:"vec4"},{name:"clearCoatColorAtDistance",size:1,type:"float"},{name:"vClearCoatTintInfos",size:2,type:"vec2"},{name:"clearCoatTintMatrix",size:16,type:"mat4"}]}}},e=new WeakMap,t=new WeakMap,i=new WeakMap,s=new WeakMap,n=new WeakMap,l=new WeakMap,r=new WeakMap,o=new WeakMap,c=new WeakMap,(()=>{const Se=typeof Symbol=="function"&&Symbol.metadata?Object.create(f[Symbol.metadata]??null):void 0;u=[k(),z("_markAllSubMeshesAsTexturesDirty")],g=[k()],S=[k()],M=[k(),z("_markAllSubMeshesAsTexturesDirty")],D=[Te(),z("_markAllSubMeshesAsTexturesDirty")],B=[k(),z("_markAllSubMeshesAsTexturesDirty")],ce=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Pe=[k(),z("_markAllSubMeshesAsTexturesDirty")],be=[Te(),z("_markAllSubMeshesAsTexturesDirty")],x=[k(),z("_markAllSubMeshesAsTexturesDirty")],ie=[it()],Be=[k()],at=[k()],ct=[Te(),z("_markAllSubMeshesAsTexturesDirty")],O(a,null,u,{kind:"accessor",name:"isEnabled",static:!1,private:!1,access:{has:y=>"isEnabled"in y,get:y=>y.isEnabled,set:(y,ee)=>{y.isEnabled=ee}},metadata:Se},d,_),O(a,null,M,{kind:"accessor",name:"indexOfRefraction",static:!1,private:!1,access:{has:y=>"indexOfRefraction"in y,get:y=>y.indexOfRefraction,set:(y,ee)=>{y.indexOfRefraction=ee}},metadata:Se},R,b),O(a,null,D,{kind:"accessor",name:"texture",static:!1,private:!1,access:{has:y=>"texture"in y,get:y=>y.texture,set:(y,ee)=>{y.texture=ee}},metadata:Se},L,H),O(a,null,B,{kind:"accessor",name:"useRoughnessFromMainTexture",static:!1,private:!1,access:{has:y=>"useRoughnessFromMainTexture"in y,get:y=>y.useRoughnessFromMainTexture,set:(y,ee)=>{y.useRoughnessFromMainTexture=ee}},metadata:Se},F,j),O(a,null,ce,{kind:"accessor",name:"textureRoughness",static:!1,private:!1,access:{has:y=>"textureRoughness"in y,get:y=>y.textureRoughness,set:(y,ee)=>{y.textureRoughness=ee}},metadata:Se},Ce,Le),O(a,null,Pe,{kind:"accessor",name:"remapF0OnInterfaceChange",static:!1,private:!1,access:{has:y=>"remapF0OnInterfaceChange"in y,get:y=>y.remapF0OnInterfaceChange,set:(y,ee)=>{y.remapF0OnInterfaceChange=ee}},metadata:Se},De,Ne),O(a,null,be,{kind:"accessor",name:"bumpTexture",static:!1,private:!1,access:{has:y=>"bumpTexture"in y,get:y=>y.bumpTexture,set:(y,ee)=>{y.bumpTexture=ee}},metadata:Se},ne,U),O(a,null,x,{kind:"accessor",name:"isTintEnabled",static:!1,private:!1,access:{has:y=>"isTintEnabled"in y,get:y=>y.isTintEnabled,set:(y,ee)=>{y.isTintEnabled=ee}},metadata:Se},P,q),O(a,null,ct,{kind:"accessor",name:"tintTexture",static:!1,private:!1,access:{has:y=>"tintTexture"in y,get:y=>y.tintTexture,set:(y,ee)=>{y.tintTexture=ee}},metadata:Se},ft,ut),O(null,null,g,{kind:"field",name:"intensity",static:!1,private:!1,access:{has:y=>"intensity"in y,get:y=>y.intensity,set:(y,ee)=>{y.intensity=ee}},metadata:Se},E,m),O(null,null,S,{kind:"field",name:"roughness",static:!1,private:!1,access:{has:y=>"roughness"in y,get:y=>y.roughness,set:(y,ee)=>{y.roughness=ee}},metadata:Se},C,p),O(null,null,ie,{kind:"field",name:"tintColor",static:!1,private:!1,access:{has:y=>"tintColor"in y,get:y=>y.tintColor,set:(y,ee)=>{y.tintColor=ee}},metadata:Se},ae,_e),O(null,null,Be,{kind:"field",name:"tintColorAtDistance",static:!1,private:!1,access:{has:y=>"tintColorAtDistance"in y,get:y=>y.tintColorAtDistance,set:(y,ee)=>{y.tintColorAtDistance=ee}},metadata:Se},Fe,rt),O(null,null,at,{kind:"field",name:"tintThickness",static:!1,private:!1,access:{has:y=>"tintThickness"in y,get:y=>y.tintThickness,set:(y,ee)=>{y.tintThickness=ee}},metadata:Se},ot,lt),Se&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:Se})})(),a._DefaultIndexOfRefraction=1.5,a})();class T_ extends Nt{constructor(){super(...arguments),this.IRIDESCENCE=!1,this.IRIDESCENCE_TEXTURE=!1,this.IRIDESCENCE_TEXTUREDIRECTUV=0,this.IRIDESCENCE_THICKNESS_TEXTURE=!1,this.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV=0}}let A_=(()=>{var a,e,t,i;let s=Ut,n,l=[],r=[],o,c=[],f=[],u,d=[],_=[],g,E=[],m=[],S,C=[],p=[],M,R=[],b=[],D,L=[],H=[];return a=class extends s{get isEnabled(){return X(this,e,"f")}set isEnabled(F){W(this,e,F,"f")}get texture(){return X(this,t,"f")}set texture(F){W(this,t,F,"f")}get thicknessTexture(){return X(this,i,"f")}set thicknessTexture(F){W(this,i,F,"f")}_markAllSubMeshesAsTexturesDirty(){this._enable(this._isEnabled),this._internalMarkAllSubMeshesAsTexturesDirty()}isCompatible(){return!0}constructor(F,j=!0){super(F,"PBRIridescence",110,new T_,j),this._isEnabled=!1,e.set(this,v(this,l,!1)),this.intensity=(v(this,r),v(this,c,1)),this.minimumThickness=(v(this,f),v(this,d,a._DefaultMinimumThickness)),this.maximumThickness=(v(this,_),v(this,E,a._DefaultMaximumThickness)),this.indexOfRefraction=(v(this,m),v(this,C,a._DefaultIndexOfRefraction)),this._texture=(v(this,p),null),t.set(this,v(this,R,null)),this._thicknessTexture=(v(this,b),null),i.set(this,v(this,L,null)),this._internalMarkAllSubMeshesAsTexturesDirty=v(this,H),this._bindsMaterialValuesOnly=!0,this._internalMarkAllSubMeshesAsTexturesDirty=F._dirtyCallbacks[1]}isReadyForSubMesh(F,j){return this._isEnabled?!(F._areTexturesDirty&&j.texturesEnabled&&(this._texture&&Y.IridescenceTextureEnabled&&!this._texture.isReadyOrNotBlocking()||this._thicknessTexture&&Y.IridescenceTextureEnabled&&!this._thicknessTexture.isReadyOrNotBlocking())):!0}prepareDefinesBeforeAttributes(F,j){this._isEnabled?(F.IRIDESCENCE=!0,F._areTexturesDirty&&j.texturesEnabled&&(this._texture&&Y.IridescenceTextureEnabled?Ae(this._texture,F,"IRIDESCENCE_TEXTURE"):F.IRIDESCENCE_TEXTURE=!1,this._thicknessTexture&&Y.IridescenceTextureEnabled?Ae(this._thicknessTexture,F,"IRIDESCENCE_THICKNESS_TEXTURE"):F.IRIDESCENCE_THICKNESS_TEXTURE=!1)):(F.IRIDESCENCE=!1,F.IRIDESCENCE_TEXTURE=!1,F.IRIDESCENCE_THICKNESS_TEXTURE=!1,F.IRIDESCENCE_TEXTUREDIRECTUV=0,F.IRIDESCENCE_THICKNESS_TEXTUREDIRECTUV=0)}bindForSubMesh(F,j){if(!this._isEnabled)return;const ce=this._material.isFrozen;(!F.useUbo||!ce||!F.isSync)&&((this._texture||this._thicknessTexture)&&Y.IridescenceTextureEnabled&&(F.updateFloat4("vIridescenceInfos",this._texture?.coordinatesIndex??0,this._texture?.level??0,this._thicknessTexture?.coordinatesIndex??0,this._thicknessTexture?.level??0),this._texture&&Ie(this._texture,F,"iridescence"),this._thicknessTexture&&Ie(this._thicknessTexture,F,"iridescenceThickness")),F.updateFloat4("vIridescenceParams",this.intensity,this.indexOfRefraction,this.minimumThickness,this.maximumThickness)),j.texturesEnabled&&(this._texture&&Y.IridescenceTextureEnabled&&F.setTexture("iridescenceSampler",this._texture),this._thicknessTexture&&Y.IridescenceTextureEnabled&&F.setTexture("iridescenceThicknessSampler",this._thicknessTexture))}hasTexture(F){return this._texture===F||this._thicknessTexture===F}getActiveTextures(F){this._texture&&F.push(this._texture),this._thicknessTexture&&F.push(this._thicknessTexture)}getAnimatables(F){this._texture&&this._texture.animations&&this._texture.animations.length>0&&F.push(this._texture),this._thicknessTexture&&this._thicknessTexture.animations&&this._thicknessTexture.animations.length>0&&F.push(this._thicknessTexture)}dispose(F){F&&(this._texture?.dispose(),this._thicknessTexture?.dispose())}getClassName(){return"PBRIridescenceConfiguration"}addFallbacks(F,j,ce){return F.IRIDESCENCE&&j.addFallback(ce++,"IRIDESCENCE"),ce}getSamplers(F){F.push("iridescenceSampler","iridescenceThicknessSampler")}getUniforms(){return{ubo:[{name:"vIridescenceParams",size:4,type:"vec4"},{name:"vIridescenceInfos",size:4,type:"vec4"},{name:"iridescenceMatrix",size:16,type:"mat4"},{name:"iridescenceThicknessMatrix",size:16,type:"mat4"}]}}},e=new WeakMap,t=new WeakMap,i=new WeakMap,(()=>{const B=typeof Symbol=="function"&&Symbol.metadata?Object.create(s[Symbol.metadata]??null):void 0;n=[k(),z("_markAllSubMeshesAsTexturesDirty")],o=[k()],u=[k()],g=[k()],S=[k()],M=[Te(),z("_markAllSubMeshesAsTexturesDirty")],D=[Te(),z("_markAllSubMeshesAsTexturesDirty")],O(a,null,n,{kind:"accessor",name:"isEnabled",static:!1,private:!1,access:{has:F=>"isEnabled"in F,get:F=>F.isEnabled,set:(F,j)=>{F.isEnabled=j}},metadata:B},l,r),O(a,null,M,{kind:"accessor",name:"texture",static:!1,private:!1,access:{has:F=>"texture"in F,get:F=>F.texture,set:(F,j)=>{F.texture=j}},metadata:B},R,b),O(a,null,D,{kind:"accessor",name:"thicknessTexture",static:!1,private:!1,access:{has:F=>"thicknessTexture"in F,get:F=>F.thicknessTexture,set:(F,j)=>{F.thicknessTexture=j}},metadata:B},L,H),O(null,null,o,{kind:"field",name:"intensity",static:!1,private:!1,access:{has:F=>"intensity"in F,get:F=>F.intensity,set:(F,j)=>{F.intensity=j}},metadata:B},c,f),O(null,null,u,{kind:"field",name:"minimumThickness",static:!1,private:!1,access:{has:F=>"minimumThickness"in F,get:F=>F.minimumThickness,set:(F,j)=>{F.minimumThickness=j}},metadata:B},d,_),O(null,null,g,{kind:"field",name:"maximumThickness",static:!1,private:!1,access:{has:F=>"maximumThickness"in F,get:F=>F.maximumThickness,set:(F,j)=>{F.maximumThickness=j}},metadata:B},E,m),O(null,null,S,{kind:"field",name:"indexOfRefraction",static:!1,private:!1,access:{has:F=>"indexOfRefraction"in F,get:F=>F.indexOfRefraction,set:(F,j)=>{F.indexOfRefraction=j}},metadata:B},C,p),B&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:B})})(),a._DefaultMinimumThickness=100,a._DefaultMaximumThickness=400,a._DefaultIndexOfRefraction=1.3,a})();class I_ extends Nt{constructor(){super(...arguments),this.ANISOTROPIC=!1,this.ANISOTROPIC_TEXTURE=!1,this.ANISOTROPIC_TEXTUREDIRECTUV=0,this.ANISOTROPIC_LEGACY=!1,this.MAINUV1=!1}}let S_=(()=>{var a,e,t,i;let s=Ut,n,l=[],r=[],o,c=[],f=[],u,d=[],_=[],g,E=[],m=[],S,C=[],p=[];return a=class extends s{get isEnabled(){return X(this,e,"f")}set isEnabled(R){W(this,e,R,"f")}set angle(R){this.direction.x=Math.cos(R),this.direction.y=Math.sin(R)}get angle(){return Math.atan2(this.direction.y,this.direction.x)}get texture(){return X(this,t,"f")}set texture(R){W(this,t,R,"f")}get legacy(){return X(this,i,"f")}set legacy(R){W(this,i,R,"f")}_markAllSubMeshesAsTexturesDirty(){this._enable(this._isEnabled),this._internalMarkAllSubMeshesAsTexturesDirty()}_markAllSubMeshesAsMiscDirty(){this._enable(this._isEnabled),this._internalMarkAllSubMeshesAsMiscDirty()}isCompatible(){return!0}constructor(R,b=!0){super(R,"PBRAnisotropic",110,new I_,b),this._isEnabled=!1,e.set(this,v(this,l,!1)),this.intensity=(v(this,r),v(this,c,1)),this.direction=(v(this,f),v(this,d,new Ye(1,0))),this._texture=(v(this,_),null),t.set(this,v(this,E,null)),this._legacy=(v(this,m),!1),i.set(this,v(this,C,!1)),this._internalMarkAllSubMeshesAsTexturesDirty=v(this,p),this._bindsMaterialValuesOnly=!0,this._internalMarkAllSubMeshesAsTexturesDirty=R._dirtyCallbacks[1],this._internalMarkAllSubMeshesAsMiscDirty=R._dirtyCallbacks[16]}isReadyForSubMesh(R,b){return this._isEnabled?!(R._areTexturesDirty&&b.texturesEnabled&&this._texture&&Y.AnisotropicTextureEnabled&&!this._texture.isReadyOrNotBlocking()):!0}prepareDefinesBeforeAttributes(R,b,D){this._isEnabled?(R.ANISOTROPIC=this._isEnabled,this._isEnabled&&!D.isVerticesDataPresent(A.TangentKind)&&(R._needUVs=!0,R.MAINUV1=!0),R._areTexturesDirty&&b.texturesEnabled&&(this._texture&&Y.AnisotropicTextureEnabled?Ae(this._texture,R,"ANISOTROPIC_TEXTURE"):R.ANISOTROPIC_TEXTURE=!1),R._areMiscDirty&&(R.ANISOTROPIC_LEGACY=this._legacy)):(R.ANISOTROPIC=!1,R.ANISOTROPIC_TEXTURE=!1,R.ANISOTROPIC_TEXTUREDIRECTUV=0,R.ANISOTROPIC_LEGACY=!1)}bindForSubMesh(R,b){if(!this._isEnabled)return;const D=this._material.isFrozen;(!R.useUbo||!D||!R.isSync)&&(this._texture&&Y.AnisotropicTextureEnabled&&(R.updateFloat2("vAnisotropyInfos",this._texture.coordinatesIndex,this._texture.level),Ie(this._texture,R,"anisotropy")),R.updateFloat3("vAnisotropy",this.direction.x,this.direction.y,this.intensity)),b.texturesEnabled&&this._texture&&Y.AnisotropicTextureEnabled&&R.setTexture("anisotropySampler",this._texture)}hasTexture(R){return this._texture===R}getActiveTextures(R){this._texture&&R.push(this._texture)}getAnimatables(R){this._texture&&this._texture.animations&&this._texture.animations.length>0&&R.push(this._texture)}dispose(R){R&&this._texture&&this._texture.dispose()}getClassName(){return"PBRAnisotropicConfiguration"}addFallbacks(R,b,D){return R.ANISOTROPIC&&b.addFallback(D++,"ANISOTROPIC"),D}getSamplers(R){R.push("anisotropySampler")}getUniforms(){return{ubo:[{name:"vAnisotropy",size:3,type:"vec3"},{name:"vAnisotropyInfos",size:2,type:"vec2"},{name:"anisotropyMatrix",size:16,type:"mat4"}]}}parse(R,b,D){super.parse(R,b,D),R.legacy===void 0&&(this.legacy=!0)}},e=new WeakMap,t=new WeakMap,i=new WeakMap,(()=>{const M=typeof Symbol=="function"&&Symbol.metadata?Object.create(s[Symbol.metadata]??null):void 0;n=[k(),z("_markAllSubMeshesAsTexturesDirty")],o=[k()],u=[ah()],g=[Te(),z("_markAllSubMeshesAsTexturesDirty")],S=[k(),z("_markAllSubMeshesAsMiscDirty")],O(a,null,n,{kind:"accessor",name:"isEnabled",static:!1,private:!1,access:{has:R=>"isEnabled"in R,get:R=>R.isEnabled,set:(R,b)=>{R.isEnabled=b}},metadata:M},l,r),O(a,null,g,{kind:"accessor",name:"texture",static:!1,private:!1,access:{has:R=>"texture"in R,get:R=>R.texture,set:(R,b)=>{R.texture=b}},metadata:M},E,m),O(a,null,S,{kind:"accessor",name:"legacy",static:!1,private:!1,access:{has:R=>"legacy"in R,get:R=>R.legacy,set:(R,b)=>{R.legacy=b}},metadata:M},C,p),O(null,null,o,{kind:"field",name:"intensity",static:!1,private:!1,access:{has:R=>"intensity"in R,get:R=>R.intensity,set:(R,b)=>{R.intensity=b}},metadata:M},c,f),O(null,null,u,{kind:"field",name:"direction",static:!1,private:!1,access:{has:R=>"direction"in R,get:R=>R.direction,set:(R,b)=>{R.direction=b}},metadata:M},d,_),M&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:M})})(),a})();class v_ extends Nt{constructor(){super(...arguments),this.SHEEN=!1,this.SHEEN_TEXTURE=!1,this.SHEEN_GAMMATEXTURE=!1,this.SHEEN_TEXTURE_ROUGHNESS=!1,this.SHEEN_TEXTUREDIRECTUV=0,this.SHEEN_TEXTURE_ROUGHNESSDIRECTUV=0,this.SHEEN_LINKWITHALBEDO=!1,this.SHEEN_ROUGHNESS=!1,this.SHEEN_ALBEDOSCALING=!1,this.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE=!1}}let R_=(()=>{var a,e,t,i,s,n,l,r;let o=Ut,c,f=[],u=[],d,_=[],g=[],E,m=[],S=[],C,p=[],M=[],R,b=[],D=[],L,H=[],B=[],F,j=[],ce=[],Ce,Le=[],Pe=[],De,Ne=[],be=[];return a=class extends o{get isEnabled(){return X(this,e,"f")}set isEnabled(U){W(this,e,U,"f")}get linkSheenWithAlbedo(){return X(this,t,"f")}set linkSheenWithAlbedo(U){W(this,t,U,"f")}get texture(){return X(this,i,"f")}set texture(U){W(this,i,U,"f")}get useRoughnessFromMainTexture(){return X(this,s,"f")}set useRoughnessFromMainTexture(U){W(this,s,U,"f")}get roughness(){return X(this,n,"f")}set roughness(U){W(this,n,U,"f")}get textureRoughness(){return X(this,l,"f")}set textureRoughness(U){W(this,l,U,"f")}get albedoScaling(){return X(this,r,"f")}set albedoScaling(U){W(this,r,U,"f")}_markAllSubMeshesAsTexturesDirty(){this._enable(this._isEnabled),this._internalMarkAllSubMeshesAsTexturesDirty()}isCompatible(){return!0}constructor(U,x=!0){super(U,"Sheen",120,new v_,x),this._isEnabled=!1,e.set(this,v(this,f,!1)),this._linkSheenWithAlbedo=(v(this,u),!1),t.set(this,v(this,_,!1)),this.intensity=(v(this,g),v(this,m,1)),this.color=(v(this,S),v(this,p,oe.White())),this._texture=(v(this,M),null),i.set(this,v(this,b,null)),this._useRoughnessFromMainTexture=(v(this,D),!0),s.set(this,v(this,H,!0)),this._roughness=(v(this,B),null),n.set(this,v(this,j,null)),this._textureRoughness=(v(this,ce),null),l.set(this,v(this,Le,null)),this._albedoScaling=(v(this,Pe),!1),r.set(this,v(this,Ne,!1)),this._internalMarkAllSubMeshesAsTexturesDirty=v(this,be),this._bindsMaterialValuesOnly=!0,this._internalMarkAllSubMeshesAsTexturesDirty=U._dirtyCallbacks[1]}isReadyForSubMesh(U,x){return this._isEnabled?!(U._areTexturesDirty&&x.texturesEnabled&&(this._texture&&Y.SheenTextureEnabled&&!this._texture.isReadyOrNotBlocking()||this._textureRoughness&&Y.SheenTextureEnabled&&!this._textureRoughness.isReadyOrNotBlocking())):!0}prepareDefinesBeforeAttributes(U,x){this._isEnabled?(U.SHEEN=!0,U.SHEEN_LINKWITHALBEDO=this._linkSheenWithAlbedo,U.SHEEN_ROUGHNESS=this._roughness!==null,U.SHEEN_ALBEDOSCALING=this._albedoScaling,U.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE=this._useRoughnessFromMainTexture,U._areTexturesDirty&&x.texturesEnabled&&(this._texture&&Y.SheenTextureEnabled?(Ae(this._texture,U,"SHEEN_TEXTURE"),U.SHEEN_GAMMATEXTURE=this._texture.gammaSpace):U.SHEEN_TEXTURE=!1,this._textureRoughness&&Y.SheenTextureEnabled?Ae(this._textureRoughness,U,"SHEEN_TEXTURE_ROUGHNESS"):U.SHEEN_TEXTURE_ROUGHNESS=!1)):(U.SHEEN=!1,U.SHEEN_TEXTURE=!1,U.SHEEN_TEXTURE_ROUGHNESS=!1,U.SHEEN_LINKWITHALBEDO=!1,U.SHEEN_ROUGHNESS=!1,U.SHEEN_ALBEDOSCALING=!1,U.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE=!1,U.SHEEN_GAMMATEXTURE=!1,U.SHEEN_TEXTUREDIRECTUV=0,U.SHEEN_TEXTURE_ROUGHNESSDIRECTUV=0)}bindForSubMesh(U,x,P,q){if(!this._isEnabled)return;const ie=q.materialDefines,ae=this._material.isFrozen;(!U.useUbo||!ae||!U.isSync)&&((this._texture||this._textureRoughness)&&Y.SheenTextureEnabled&&(U.updateFloat4("vSheenInfos",this._texture?.coordinatesIndex??0,this._texture?.level??0,this._textureRoughness?.coordinatesIndex??0,this._textureRoughness?.level??0),this._texture&&Ie(this._texture,U,"sheen"),this._textureRoughness&&!ie.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE&&Ie(this._textureRoughness,U,"sheenRoughness")),U.updateFloat4("vSheenColor",this.color.r,this.color.g,this.color.b,this.intensity),this._roughness!==null&&U.updateFloat("vSheenRoughness",this._roughness)),x.texturesEnabled&&(this._texture&&Y.SheenTextureEnabled&&U.setTexture("sheenSampler",this._texture),this._textureRoughness&&!ie.SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE&&Y.SheenTextureEnabled&&U.setTexture("sheenRoughnessSampler",this._textureRoughness))}hasTexture(U){return this._texture===U||this._textureRoughness===U}getActiveTextures(U){this._texture&&U.push(this._texture),this._textureRoughness&&U.push(this._textureRoughness)}getAnimatables(U){this._texture&&this._texture.animations&&this._texture.animations.length>0&&U.push(this._texture),this._textureRoughness&&this._textureRoughness.animations&&this._textureRoughness.animations.length>0&&U.push(this._textureRoughness)}dispose(U){U&&(this._texture?.dispose(),this._textureRoughness?.dispose())}getClassName(){return"PBRSheenConfiguration"}addFallbacks(U,x,P){return U.SHEEN&&x.addFallback(P++,"SHEEN"),P}getSamplers(U){U.push("sheenSampler","sheenRoughnessSampler")}getUniforms(){return{ubo:[{name:"vSheenColor",size:4,type:"vec4"},{name:"vSheenRoughness",size:1,type:"float"},{name:"vSheenInfos",size:4,type:"vec4"},{name:"sheenMatrix",size:16,type:"mat4"},{name:"sheenRoughnessMatrix",size:16,type:"mat4"}]}}},e=new WeakMap,t=new WeakMap,i=new WeakMap,s=new WeakMap,n=new WeakMap,l=new WeakMap,r=new WeakMap,(()=>{const ne=typeof Symbol=="function"&&Symbol.metadata?Object.create(o[Symbol.metadata]??null):void 0;c=[k(),z("_markAllSubMeshesAsTexturesDirty")],d=[k(),z("_markAllSubMeshesAsTexturesDirty")],E=[k()],C=[it()],R=[Te(),z("_markAllSubMeshesAsTexturesDirty")],L=[k(),z("_markAllSubMeshesAsTexturesDirty")],F=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ce=[Te(),z("_markAllSubMeshesAsTexturesDirty")],De=[k(),z("_markAllSubMeshesAsTexturesDirty")],O(a,null,c,{kind:"accessor",name:"isEnabled",static:!1,private:!1,access:{has:U=>"isEnabled"in U,get:U=>U.isEnabled,set:(U,x)=>{U.isEnabled=x}},metadata:ne},f,u),O(a,null,d,{kind:"accessor",name:"linkSheenWithAlbedo",static:!1,private:!1,access:{has:U=>"linkSheenWithAlbedo"in U,get:U=>U.linkSheenWithAlbedo,set:(U,x)=>{U.linkSheenWithAlbedo=x}},metadata:ne},_,g),O(a,null,R,{kind:"accessor",name:"texture",static:!1,private:!1,access:{has:U=>"texture"in U,get:U=>U.texture,set:(U,x)=>{U.texture=x}},metadata:ne},b,D),O(a,null,L,{kind:"accessor",name:"useRoughnessFromMainTexture",static:!1,private:!1,access:{has:U=>"useRoughnessFromMainTexture"in U,get:U=>U.useRoughnessFromMainTexture,set:(U,x)=>{U.useRoughnessFromMainTexture=x}},metadata:ne},H,B),O(a,null,F,{kind:"accessor",name:"roughness",static:!1,private:!1,access:{has:U=>"roughness"in U,get:U=>U.roughness,set:(U,x)=>{U.roughness=x}},metadata:ne},j,ce),O(a,null,Ce,{kind:"accessor",name:"textureRoughness",static:!1,private:!1,access:{has:U=>"textureRoughness"in U,get:U=>U.textureRoughness,set:(U,x)=>{U.textureRoughness=x}},metadata:ne},Le,Pe),O(a,null,De,{kind:"accessor",name:"albedoScaling",static:!1,private:!1,access:{has:U=>"albedoScaling"in U,get:U=>U.albedoScaling,set:(U,x)=>{U.albedoScaling=x}},metadata:ne},Ne,be),O(null,null,E,{kind:"field",name:"intensity",static:!1,private:!1,access:{has:U=>"intensity"in U,get:U=>U.intensity,set:(U,x)=>{U.intensity=x}},metadata:ne},m,S),O(null,null,C,{kind:"field",name:"color",static:!1,private:!1,access:{has:U=>"color"in U,get:U=>U.color,set:(U,x)=>{U.color=x}},metadata:ne},p,M),ne&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:ne})})(),a})();class C_ extends Nt{constructor(){super(...arguments),this.SUBSURFACE=!1,this.SS_REFRACTION=!1,this.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS=!1,this.SS_TRANSLUCENCY=!1,this.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS=!1,this.SS_SCATTERING=!1,this.SS_DISPERSION=!1,this.SS_THICKNESSANDMASK_TEXTURE=!1,this.SS_THICKNESSANDMASK_TEXTUREDIRECTUV=0,this.SS_HAS_THICKNESS=!1,this.SS_REFRACTIONINTENSITY_TEXTURE=!1,this.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV=0,this.SS_TRANSLUCENCYINTENSITY_TEXTURE=!1,this.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV=0,this.SS_TRANSLUCENCYCOLOR_TEXTURE=!1,this.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV=0,this.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA=!1,this.SS_REFRACTIONMAP_3D=!1,this.SS_REFRACTIONMAP_OPPOSITEZ=!1,this.SS_LODINREFRACTIONALPHA=!1,this.SS_GAMMAREFRACTION=!1,this.SS_RGBDREFRACTION=!1,this.SS_LINEARSPECULARREFRACTION=!1,this.SS_LINKREFRACTIONTOTRANSPARENCY=!1,this.SS_ALBEDOFORREFRACTIONTINT=!1,this.SS_ALBEDOFORTRANSLUCENCYTINT=!1,this.SS_USE_LOCAL_REFRACTIONMAP_CUBIC=!1,this.SS_USE_THICKNESS_AS_DEPTH=!1,this.SS_REFRACTIONMAP_EYE_LAYERS=!1,this.SS_REFRACTIONMAP_EYE_LAYERS_HIGHP=!1,this.SS_USE_GLTF_TEXTURES=!1,this.SS_APPLY_ALBEDO_AFTER_SUBSURFACE=!1,this.SS_TRANSLUCENCY_LEGACY=!1}}let x_=(()=>{var a,e,t,i,s,n,l,r,o,c,f,u,d,_,g,E,m;let S=Ut,C,p=[],M=[],R,b=[],D=[],L,H=[],B=[],F,j=[],ce=[],Ce,Le=[],Pe=[],De,Ne=[],be=[],ne,U=[],x=[],P,q=[],ie=[],ae,_e=[],Be=[],Fe,rt=[],at=[],ot,lt=[],ct=[],ft,ut=[],Se=[],y,ee=[],xe=[],Ue,ke=[],Rt=[],gt,pt=[],Et=[],Tt,At=[],Ct=[],xt,Lt=[],qt=[],wt,jt=[],Zt=[],Jt,$t=[],ei=[],ti,ii=[],si=[],ni,ri=[],ai=[],oi,li=[],ci=[],fi,ui=[],hi=[],di,_i=[],mi=[],gi,pi=[],Ei=[],Ti,Ai=[],Ii=[],Si,vi=[],Ri=[],Ci,xi=[],Mi=[],bi,Di=[],Ni=[],yi,Oi=[],Li=[];return a=class extends S{get isRefractionEnabled(){return X(this,e,"f")}set isRefractionEnabled(T){W(this,e,T,"f")}get isTranslucencyEnabled(){return X(this,t,"f")}set isTranslucencyEnabled(T){W(this,t,T,"f")}get isDispersionEnabled(){return X(this,i,"f")}set isDispersionEnabled(T){W(this,i,T,"f")}get isScatteringEnabled(){return X(this,s,"f")}set isScatteringEnabled(T){W(this,s,T,"f")}get scatteringDiffusionProfile(){return this._scene.subSurfaceConfiguration?this._scene.subSurfaceConfiguration.ssDiffusionProfileColors[this._scatteringDiffusionProfileIndex]:null}set scatteringDiffusionProfile(T){this._scene.enableSubSurfaceForPrePass()&&T&&(this._scatteringDiffusionProfileIndex=this._scene.subSurfaceConfiguration.addDiffusionProfile(T))}get useAlbedoToTintRefraction(){return X(this,n,"f")}set useAlbedoToTintRefraction(T){W(this,n,T,"f")}get useAlbedoToTintTranslucency(){return X(this,l,"f")}set useAlbedoToTintTranslucency(T){W(this,l,T,"f")}get thicknessTexture(){return X(this,r,"f")}set thicknessTexture(T){W(this,r,T,"f")}get refractionTexture(){return X(this,o,"f")}set refractionTexture(T){W(this,o,T,"f")}get indexOfRefraction(){return X(this,c,"f")}set indexOfRefraction(T){W(this,c,T,"f")}get volumeIndexOfRefraction(){return this._volumeIndexOfRefraction>=1?this._volumeIndexOfRefraction:this._indexOfRefraction}set volumeIndexOfRefraction(T){const Q=T>=1?T:-1;this._volumeIndexOfRefraction!==Q&&(this._volumeIndexOfRefraction=Q,this._markAllSubMeshesAsTexturesDirty())}get invertRefractionY(){return X(this,f,"f")}set invertRefractionY(T){W(this,f,T,"f")}get linkRefractionWithTransparency(){return X(this,u,"f")}set linkRefractionWithTransparency(T){W(this,u,T,"f")}get useMaskFromThicknessTexture(){return X(this,d,"f")}set useMaskFromThicknessTexture(T){W(this,d,T,"f")}get refractionIntensityTexture(){return X(this,_,"f")}set refractionIntensityTexture(T){W(this,_,T,"f")}get translucencyIntensityTexture(){return X(this,g,"f")}set translucencyIntensityTexture(T){W(this,g,T,"f")}get translucencyColorTexture(){return X(this,E,"f")}set translucencyColorTexture(T){W(this,E,T,"f")}get useGltfStyleTextures(){return X(this,m,"f")}set useGltfStyleTextures(T){W(this,m,T,"f")}get legacyTransluceny(){return this.legacyTranslucency}set legacyTransluceny(T){this.legacyTranslucency=T}_markAllSubMeshesAsTexturesDirty(){this._enable(this._isRefractionEnabled||this._isTranslucencyEnabled||this._isScatteringEnabled),this._internalMarkAllSubMeshesAsTexturesDirty()}_markScenePrePassDirty(){this._enable(this._isRefractionEnabled||this._isTranslucencyEnabled||this._isScatteringEnabled),this._internalMarkAllSubMeshesAsTexturesDirty(),this._internalMarkScenePrePassDirty()}isCompatible(){return!0}constructor(T,Q=!0){super(T,"PBRSubSurface",130,new C_,Q),this._isRefractionEnabled=!1,e.set(this,v(this,p,!1)),this._isTranslucencyEnabled=(v(this,M),!1),t.set(this,v(this,b,!1)),this._isDispersionEnabled=(v(this,D),!1),i.set(this,v(this,H,!1)),this._isScatteringEnabled=(v(this,B),!1),s.set(this,v(this,j,!1)),this._scatteringDiffusionProfileIndex=(v(this,ce),v(this,Le,0)),this.refractionIntensity=(v(this,Pe),v(this,Ne,1)),this.translucencyIntensity=(v(this,be),v(this,U,1)),this._useAlbedoToTintRefraction=(v(this,x),!1),n.set(this,v(this,q,!1)),this._useAlbedoToTintTranslucency=(v(this,ie),!1),l.set(this,v(this,_e,!1)),this._thicknessTexture=(v(this,Be),null),r.set(this,v(this,rt,null)),this._refractionTexture=(v(this,at),null),o.set(this,v(this,lt,null)),this._indexOfRefraction=(v(this,ct),1.5),c.set(this,v(this,ut,1.5)),this._volumeIndexOfRefraction=(v(this,Se),v(this,ee,-1)),this._invertRefractionY=(v(this,xe),!1),f.set(this,v(this,ke,!1)),this._linkRefractionWithTransparency=(v(this,Rt),!1),u.set(this,v(this,pt,!1)),this.minimumThickness=(v(this,Et),v(this,At,0)),this.maximumThickness=(v(this,Ct),v(this,Lt,1)),this.useThicknessAsDepth=(v(this,qt),v(this,jt,!1)),this.tintColor=(v(this,Zt),v(this,$t,oe.White())),this.tintColorAtDistance=(v(this,ei),v(this,ii,1)),this.dispersion=(v(this,si),v(this,ri,0)),this.diffusionDistance=(v(this,ai),v(this,li,oe.White())),this._useMaskFromThicknessTexture=(v(this,ci),!1),d.set(this,v(this,ui,!1)),this._refractionIntensityTexture=(v(this,hi),null),_.set(this,v(this,_i,null)),this._translucencyIntensityTexture=(v(this,mi),null),g.set(this,v(this,pi,null)),this.translucencyColor=(v(this,Ei),v(this,Ai,null)),this._translucencyColorTexture=(v(this,Ii),null),E.set(this,v(this,vi,null)),this._useGltfStyleTextures=(v(this,Ri),!0),m.set(this,v(this,xi,!0)),this.applyAlbedoAfterSubSurface=(v(this,Mi),v(this,Di,a.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE)),this.legacyTranslucency=(v(this,Ni),v(this,Oi,a.DEFAULT_LEGACY_TRANSLUCENCY)),this._scene=v(this,Li),this._scene=T.getScene(),this.registerForExtraEvents=!0,this._internalMarkAllSubMeshesAsTexturesDirty=T._dirtyCallbacks[1],this._internalMarkScenePrePassDirty=T._dirtyCallbacks[32]}isReadyForSubMesh(T,Q){if(!this._isRefractionEnabled&&!this._isTranslucencyEnabled&&!this._isScatteringEnabled)return!0;if(T._areTexturesDirty&&Q.texturesEnabled){if(this._thicknessTexture&&Y.ThicknessTextureEnabled&&!this._thicknessTexture.isReadyOrNotBlocking()||this._refractionIntensityTexture&&Y.RefractionIntensityTextureEnabled&&!this._refractionIntensityTexture.isReadyOrNotBlocking()||this._translucencyColorTexture&&Y.TranslucencyColorTextureEnabled&&!this._translucencyColorTexture.isReadyOrNotBlocking()||this._translucencyIntensityTexture&&Y.TranslucencyIntensityTextureEnabled&&!this._translucencyIntensityTexture.isReadyOrNotBlocking())return!1;const Qe=this._getRefractionTexture(Q);if(Qe&&Y.RefractionTextureEnabled&&!Qe.isReadyOrNotBlocking())return!1}return!0}prepareDefinesBeforeAttributes(T,Q){if(!this._isRefractionEnabled&&!this._isTranslucencyEnabled&&!this._isScatteringEnabled){T.SUBSURFACE=!1,T.SS_DISPERSION=!1,T.SS_TRANSLUCENCY=!1,T.SS_SCATTERING=!1,T.SS_REFRACTION=!1,T.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS=!1,T.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS=!1,T.SS_THICKNESSANDMASK_TEXTURE=!1,T.SS_THICKNESSANDMASK_TEXTUREDIRECTUV=0,T.SS_HAS_THICKNESS=!1,T.SS_REFRACTIONINTENSITY_TEXTURE=!1,T.SS_REFRACTIONINTENSITY_TEXTUREDIRECTUV=0,T.SS_TRANSLUCENCYINTENSITY_TEXTURE=!1,T.SS_TRANSLUCENCYINTENSITY_TEXTUREDIRECTUV=0,T.SS_REFRACTIONMAP_3D=!1,T.SS_REFRACTIONMAP_OPPOSITEZ=!1,T.SS_LODINREFRACTIONALPHA=!1,T.SS_GAMMAREFRACTION=!1,T.SS_RGBDREFRACTION=!1,T.SS_LINEARSPECULARREFRACTION=!1,T.SS_LINKREFRACTIONTOTRANSPARENCY=!1,T.SS_ALBEDOFORREFRACTIONTINT=!1,T.SS_ALBEDOFORTRANSLUCENCYTINT=!1,T.SS_USE_LOCAL_REFRACTIONMAP_CUBIC=!1,T.SS_USE_THICKNESS_AS_DEPTH=!1,T.SS_REFRACTIONMAP_EYE_LAYERS=!1,T.SS_REFRACTIONMAP_EYE_LAYERS_HIGHP=!1,T.SS_USE_GLTF_TEXTURES=!1,T.SS_TRANSLUCENCYCOLOR_TEXTURE=!1,T.SS_TRANSLUCENCYCOLOR_TEXTUREDIRECTUV=0,T.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA=!1,T.SS_APPLY_ALBEDO_AFTER_SUBSURFACE=!1;return}if(T._areTexturesDirty){if(T.SUBSURFACE=!0,T.SS_DISPERSION=this._isDispersionEnabled,T.SS_TRANSLUCENCY=this._isTranslucencyEnabled,T.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS=!1,T.SS_TRANSLUCENCY_LEGACY=this.legacyTranslucency,T.SS_SCATTERING=this._isScatteringEnabled,T.SS_THICKNESSANDMASK_TEXTURE=!1,T.SS_REFRACTIONINTENSITY_TEXTURE=!1,T.SS_TRANSLUCENCYINTENSITY_TEXTURE=!1,T.SS_HAS_THICKNESS=!1,T.SS_USE_GLTF_TEXTURES=!1,T.SS_REFRACTION=!1,T.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS=!1,T.SS_REFRACTIONMAP_3D=!1,T.SS_GAMMAREFRACTION=!1,T.SS_RGBDREFRACTION=!1,T.SS_LINEARSPECULARREFRACTION=!1,T.SS_REFRACTIONMAP_OPPOSITEZ=!1,T.SS_LODINREFRACTIONALPHA=!1,T.SS_LINKREFRACTIONTOTRANSPARENCY=!1,T.SS_ALBEDOFORREFRACTIONTINT=!1,T.SS_ALBEDOFORTRANSLUCENCYTINT=!1,T.SS_USE_LOCAL_REFRACTIONMAP_CUBIC=!1,T.SS_USE_THICKNESS_AS_DEPTH=!1,T.SS_TRANSLUCENCYCOLOR_TEXTURE=!1,T.SS_APPLY_ALBEDO_AFTER_SUBSURFACE=this.applyAlbedoAfterSubSurface,T._areTexturesDirty&&Q.texturesEnabled&&(this._thicknessTexture&&Y.ThicknessTextureEnabled&&Ae(this._thicknessTexture,T,"SS_THICKNESSANDMASK_TEXTURE"),this._refractionIntensityTexture&&Y.RefractionIntensityTextureEnabled&&Ae(this._refractionIntensityTexture,T,"SS_REFRACTIONINTENSITY_TEXTURE"),this._translucencyIntensityTexture&&Y.TranslucencyIntensityTextureEnabled&&Ae(this._translucencyIntensityTexture,T,"SS_TRANSLUCENCYINTENSITY_TEXTURE"),this._translucencyColorTexture&&Y.TranslucencyColorTextureEnabled&&(Ae(this._translucencyColorTexture,T,"SS_TRANSLUCENCYCOLOR_TEXTURE"),T.SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA=this._translucencyColorTexture.gammaSpace)),T.SS_HAS_THICKNESS=this.maximumThickness-this.minimumThickness!==0,T.SS_USE_GLTF_TEXTURES=this._useGltfStyleTextures,T.SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS=this._useMaskFromThicknessTexture&&!this._refractionIntensityTexture,T.SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS=this._useMaskFromThicknessTexture&&!this._translucencyIntensityTexture,this._isRefractionEnabled&&Q.texturesEnabled){const ve=this._getRefractionTexture(Q);ve&&Y.RefractionTextureEnabled&&(T.SS_REFRACTION=!0,T.SS_REFRACTIONMAP_3D=ve.isCube,T.SS_GAMMAREFRACTION=ve.gammaSpace,T.SS_RGBDREFRACTION=ve.isRGBD,T.SS_LINEARSPECULARREFRACTION=ve.linearSpecularLOD,T.SS_REFRACTIONMAP_OPPOSITEZ=this._scene.useRightHandedSystem&&ve.isCube?!ve.invertZ:ve.invertZ,T.SS_LODINREFRACTIONALPHA=ve.lodLevelInAlpha,T.SS_LINKREFRACTIONTOTRANSPARENCY=this._linkRefractionWithTransparency,T.SS_ALBEDOFORREFRACTIONTINT=this._useAlbedoToTintRefraction,T.SS_USE_LOCAL_REFRACTIONMAP_CUBIC=ve.isCube&&ve.boundingBoxSize,T.SS_USE_THICKNESS_AS_DEPTH=this.useThicknessAsDepth)}this._isTranslucencyEnabled&&(T.SS_ALBEDOFORTRANSLUCENCYTINT=this._useAlbedoToTintTranslucency)}const Qe=T.SS_REFRACTION&&!T.SS_REFRACTIONMAP_3D&&T.LODBASEDMICROSFURACE?oh(this._getRefractionTexture(Q),T.MULTIVIEW):null,It=lh(Qe);(T.SS_REFRACTIONMAP_EYE_LAYERS!==!!Qe||T.SS_REFRACTIONMAP_EYE_LAYERS_HIGHP!==It)&&(T.SS_REFRACTIONMAP_EYE_LAYERS=!!Qe,T.SS_REFRACTIONMAP_EYE_LAYERS_HIGHP=It,T.markAsUnprocessed())}hardBindForSubMesh(T,Q,Qe,It){if(!(!this._isRefractionEnabled&&!this._isTranslucencyEnabled&&!this._isScatteringEnabled))if(this.maximumThickness===0&&this.minimumThickness===0)T.updateFloat2("vThicknessParam",0,0);else{It.getRenderingMesh().getWorldMatrix().decompose(te.Vector3[0]);const ve=Math.max(Math.abs(te.Vector3[0].x),Math.abs(te.Vector3[0].y),Math.abs(te.Vector3[0].z));T.updateFloat2("vThicknessParam",this.minimumThickness*ve,(this.maximumThickness-this.minimumThickness)*ve)}}bindForSubMesh(T,Q,Qe,It){if(!this._isRefractionEnabled&&!this._isTranslucencyEnabled&&!this._isScatteringEnabled)return;const ve=It.materialDefines,Ki=this._material.isFrozen,Qi=this._material.realTimeFiltering,qi=ve.LODBASEDMICROSFURACE,ye=this._getRefractionTexture(Q);if(!T.useUbo||!Ki||!T.isSync){if(this._thicknessTexture&&Y.ThicknessTextureEnabled&&(T.updateFloat2("vThicknessInfos",this._thicknessTexture.coordinatesIndex,this._thicknessTexture.level),Ie(this._thicknessTexture,T,"thickness")),this._refractionIntensityTexture&&Y.RefractionIntensityTextureEnabled&&ve.SS_REFRACTIONINTENSITY_TEXTURE&&(T.updateFloat2("vRefractionIntensityInfos",this._refractionIntensityTexture.coordinatesIndex,this._refractionIntensityTexture.level),Ie(this._refractionIntensityTexture,T,"refractionIntensity")),this._translucencyColorTexture&&Y.TranslucencyColorTextureEnabled&&ve.SS_TRANSLUCENCYCOLOR_TEXTURE&&(T.updateFloat2("vTranslucencyColorInfos",this._translucencyColorTexture.coordinatesIndex,this._translucencyColorTexture.level),Ie(this._translucencyColorTexture,T,"translucencyColor")),this._translucencyIntensityTexture&&Y.TranslucencyIntensityTextureEnabled&&ve.SS_TRANSLUCENCYINTENSITY_TEXTURE&&(T.updateFloat2("vTranslucencyIntensityInfos",this._translucencyIntensityTexture.coordinatesIndex,this._translucencyIntensityTexture.level),Ie(this._translucencyIntensityTexture,T,"translucencyIntensity")),ye&&Y.RefractionTextureEnabled){T.updateMatrix("refractionMatrix",ye.getRefractionTextureMatrix());let Pi=1;ye.isCube||ye.depth&&(Pi=ye.depth);const Vt=ye.getSize().width,ji=this.volumeIndexOfRefraction;if(T.updateFloat4("vRefractionInfos",ye.level,1/ji,Pi,this._invertRefractionY?-1:1),T.updateFloat4("vRefractionMicrosurfaceInfos",Vt,ye.lodGenerationScale,ye.lodGenerationOffset,1/this.indexOfRefraction),Qi&&T.updateFloat2("vRefractionFilteringInfo",Vt,Math.log2(Vt)),ye.boundingBoxSize){const Fi=ye;T.updateVector3("vRefractionPosition",Fi.boundingBoxPosition),T.updateVector3("vRefractionSize",Fi.boundingBoxSize)}}this._isScatteringEnabled&&T.updateFloat("scatteringDiffusionProfile",this._scatteringDiffusionProfileIndex),T.updateColor3("vDiffusionDistance",this.diffusionDistance),T.updateFloat4("vTintColor",this.tintColor.r,this.tintColor.g,this.tintColor.b,Math.max(1e-5,this.tintColorAtDistance)),T.updateColor4("vTranslucencyColor",this.translucencyColor??this.tintColor,0),T.updateFloat3("vSubSurfaceIntensity",this.refractionIntensity,this.translucencyIntensity,0),T.updateFloat("dispersion",this.dispersion)}Q.texturesEnabled&&(this._thicknessTexture&&Y.ThicknessTextureEnabled&&T.setTexture("thicknessSampler",this._thicknessTexture),this._refractionIntensityTexture&&Y.RefractionIntensityTextureEnabled&&ve.SS_REFRACTIONINTENSITY_TEXTURE&&T.setTexture("refractionIntensitySampler",this._refractionIntensityTexture),this._translucencyIntensityTexture&&Y.TranslucencyIntensityTextureEnabled&&ve.SS_TRANSLUCENCYINTENSITY_TEXTURE&&T.setTexture("translucencyIntensitySampler",this._translucencyIntensityTexture),this._translucencyColorTexture&&Y.TranslucencyColorTextureEnabled&&ve.SS_TRANSLUCENCYCOLOR_TEXTURE&&T.setTexture("translucencyColorSampler",this._translucencyColorTexture),ye&&Y.RefractionTextureEnabled&&((ve.MULTIVIEW||ve.SS_REFRACTIONMAP_EYE_LAYERS)&&ch(It.effect,"SS_REFRACTIONMAP_EYE_LAYERS")?T.setTexture("refractionSampler",ye._eyeLayersTexture):qi?T.setTexture("refractionSampler",ye):(T.setTexture("refractionSampler",ye._lodTextureMid||ye),T.setTexture("refractionSamplerLow",ye._lodTextureLow||ye),T.setTexture("refractionSamplerHigh",ye._lodTextureHigh||ye))))}_getRefractionTexture(T){return this._refractionTexture?this._refractionTexture:this._isRefractionEnabled?T.environmentTexture:null}get disableAlphaBlending(){return this._isRefractionEnabled&&this._linkRefractionWithTransparency}fillRenderTargetTextures(T){Y.RefractionTextureEnabled&&this._refractionTexture&&this._refractionTexture.isRenderTarget&&T.push(this._refractionTexture)}hasTexture(T){return this._thicknessTexture===T||this._refractionTexture===T||this._refractionIntensityTexture===T||this._translucencyIntensityTexture===T||this._translucencyColorTexture===T}hasRenderTargetTextures(){return!!(Y.RefractionTextureEnabled&&this._refractionTexture&&this._refractionTexture.isRenderTarget)}getActiveTextures(T){this._thicknessTexture&&T.push(this._thicknessTexture),this._refractionTexture&&T.push(this._refractionTexture),this._refractionIntensityTexture&&T.push(this._refractionIntensityTexture),this._translucencyColorTexture&&T.push(this._translucencyColorTexture),this._translucencyIntensityTexture&&T.push(this._translucencyIntensityTexture)}getAnimatables(T){this._thicknessTexture&&this._thicknessTexture.animations&&this._thicknessTexture.animations.length>0&&T.push(this._thicknessTexture),this._refractionTexture&&this._refractionTexture.animations&&this._refractionTexture.animations.length>0&&T.push(this._refractionTexture),this._refractionIntensityTexture&&this._refractionIntensityTexture.animations&&this._refractionIntensityTexture.animations.length>0&&T.push(this._refractionIntensityTexture),this._translucencyColorTexture&&this._translucencyColorTexture.animations&&this._translucencyColorTexture.animations.length>0&&T.push(this._translucencyColorTexture),this._translucencyIntensityTexture&&this._translucencyIntensityTexture.animations&&this._translucencyIntensityTexture.animations.length>0&&T.push(this._translucencyIntensityTexture)}dispose(T){T&&(this._thicknessTexture&&this._thicknessTexture.dispose(),this._refractionTexture&&this._refractionTexture.dispose(),this._refractionIntensityTexture&&this._refractionIntensityTexture.dispose(),this._translucencyColorTexture&&this._translucencyColorTexture.dispose(),this._translucencyIntensityTexture&&this._translucencyIntensityTexture.dispose())}getClassName(){return"PBRSubSurfaceConfiguration"}addFallbacks(T,Q,Qe){return T.SS_SCATTERING&&Q.addFallback(Qe++,"SS_SCATTERING"),T.SS_TRANSLUCENCY&&Q.addFallback(Qe++,"SS_TRANSLUCENCY"),Qe}getSamplers(T){T.push("thicknessSampler","refractionIntensitySampler","translucencyIntensitySampler","refractionSampler","refractionSamplerLow","refractionSamplerHigh","translucencyColorSampler")}getUniforms(){return{ubo:[{name:"vRefractionMicrosurfaceInfos",size:4,type:"vec4"},{name:"vRefractionFilteringInfo",size:2,type:"vec2"},{name:"vTranslucencyIntensityInfos",size:2,type:"vec2"},{name:"vRefractionInfos",size:4,type:"vec4"},{name:"refractionMatrix",size:16,type:"mat4"},{name:"vThicknessInfos",size:2,type:"vec2"},{name:"vRefractionIntensityInfos",size:2,type:"vec2"},{name:"thicknessMatrix",size:16,type:"mat4"},{name:"refractionIntensityMatrix",size:16,type:"mat4"},{name:"translucencyIntensityMatrix",size:16,type:"mat4"},{name:"vThicknessParam",size:2,type:"vec2"},{name:"vDiffusionDistance",size:3,type:"vec3"},{name:"vTintColor",size:4,type:"vec4"},{name:"vSubSurfaceIntensity",size:3,type:"vec3"},{name:"vRefractionPosition",size:3,type:"vec3"},{name:"vRefractionSize",size:3,type:"vec3"},{name:"scatteringDiffusionProfile",size:1,type:"float"},{name:"dispersion",size:1,type:"float"},{name:"vTranslucencyColor",size:4,type:"vec4"},{name:"vTranslucencyColorInfos",size:2,type:"vec2"},{name:"translucencyColorMatrix",size:16,type:"mat4"}]}}},e=new WeakMap,t=new WeakMap,i=new WeakMap,s=new WeakMap,n=new WeakMap,l=new WeakMap,r=new WeakMap,o=new WeakMap,c=new WeakMap,f=new WeakMap,u=new WeakMap,d=new WeakMap,_=new WeakMap,g=new WeakMap,E=new WeakMap,m=new WeakMap,(()=>{const fe=typeof Symbol=="function"&&Symbol.metadata?Object.create(S[Symbol.metadata]??null):void 0;C=[k(),z("_markAllSubMeshesAsTexturesDirty")],R=[k(),z("_markAllSubMeshesAsTexturesDirty")],L=[k(),z("_markAllSubMeshesAsTexturesDirty")],F=[k(),z("_markScenePrePassDirty")],Ce=[k()],De=[k()],ne=[k()],P=[k(),z("_markAllSubMeshesAsTexturesDirty")],ae=[k(),z("_markAllSubMeshesAsTexturesDirty")],Fe=[Te(),z("_markAllSubMeshesAsTexturesDirty")],ot=[Te(),z("_markAllSubMeshesAsTexturesDirty")],ft=[k(),z("_markAllSubMeshesAsTexturesDirty")],y=[k()],Ue=[k(),z("_markAllSubMeshesAsTexturesDirty")],gt=[k(),z("_markAllSubMeshesAsTexturesDirty")],Tt=[k()],xt=[k()],wt=[k()],Jt=[it()],ti=[k()],ni=[k()],oi=[it()],fi=[k(),z("_markAllSubMeshesAsTexturesDirty")],di=[Te(),z("_markAllSubMeshesAsTexturesDirty")],gi=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Ti=[it()],Si=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Ci=[k(),z("_markAllSubMeshesAsTexturesDirty")],bi=[k()],yi=[k()],O(a,null,C,{kind:"accessor",name:"isRefractionEnabled",static:!1,private:!1,access:{has:T=>"isRefractionEnabled"in T,get:T=>T.isRefractionEnabled,set:(T,Q)=>{T.isRefractionEnabled=Q}},metadata:fe},p,M),O(a,null,R,{kind:"accessor",name:"isTranslucencyEnabled",static:!1,private:!1,access:{has:T=>"isTranslucencyEnabled"in T,get:T=>T.isTranslucencyEnabled,set:(T,Q)=>{T.isTranslucencyEnabled=Q}},metadata:fe},b,D),O(a,null,L,{kind:"accessor",name:"isDispersionEnabled",static:!1,private:!1,access:{has:T=>"isDispersionEnabled"in T,get:T=>T.isDispersionEnabled,set:(T,Q)=>{T.isDispersionEnabled=Q}},metadata:fe},H,B),O(a,null,F,{kind:"accessor",name:"isScatteringEnabled",static:!1,private:!1,access:{has:T=>"isScatteringEnabled"in T,get:T=>T.isScatteringEnabled,set:(T,Q)=>{T.isScatteringEnabled=Q}},metadata:fe},j,ce),O(a,null,P,{kind:"accessor",name:"useAlbedoToTintRefraction",static:!1,private:!1,access:{has:T=>"useAlbedoToTintRefraction"in T,get:T=>T.useAlbedoToTintRefraction,set:(T,Q)=>{T.useAlbedoToTintRefraction=Q}},metadata:fe},q,ie),O(a,null,ae,{kind:"accessor",name:"useAlbedoToTintTranslucency",static:!1,private:!1,access:{has:T=>"useAlbedoToTintTranslucency"in T,get:T=>T.useAlbedoToTintTranslucency,set:(T,Q)=>{T.useAlbedoToTintTranslucency=Q}},metadata:fe},_e,Be),O(a,null,Fe,{kind:"accessor",name:"thicknessTexture",static:!1,private:!1,access:{has:T=>"thicknessTexture"in T,get:T=>T.thicknessTexture,set:(T,Q)=>{T.thicknessTexture=Q}},metadata:fe},rt,at),O(a,null,ot,{kind:"accessor",name:"refractionTexture",static:!1,private:!1,access:{has:T=>"refractionTexture"in T,get:T=>T.refractionTexture,set:(T,Q)=>{T.refractionTexture=Q}},metadata:fe},lt,ct),O(a,null,ft,{kind:"accessor",name:"indexOfRefraction",static:!1,private:!1,access:{has:T=>"indexOfRefraction"in T,get:T=>T.indexOfRefraction,set:(T,Q)=>{T.indexOfRefraction=Q}},metadata:fe},ut,Se),O(a,null,Ue,{kind:"accessor",name:"invertRefractionY",static:!1,private:!1,access:{has:T=>"invertRefractionY"in T,get:T=>T.invertRefractionY,set:(T,Q)=>{T.invertRefractionY=Q}},metadata:fe},ke,Rt),O(a,null,gt,{kind:"accessor",name:"linkRefractionWithTransparency",static:!1,private:!1,access:{has:T=>"linkRefractionWithTransparency"in T,get:T=>T.linkRefractionWithTransparency,set:(T,Q)=>{T.linkRefractionWithTransparency=Q}},metadata:fe},pt,Et),O(a,null,fi,{kind:"accessor",name:"useMaskFromThicknessTexture",static:!1,private:!1,access:{has:T=>"useMaskFromThicknessTexture"in T,get:T=>T.useMaskFromThicknessTexture,set:(T,Q)=>{T.useMaskFromThicknessTexture=Q}},metadata:fe},ui,hi),O(a,null,di,{kind:"accessor",name:"refractionIntensityTexture",static:!1,private:!1,access:{has:T=>"refractionIntensityTexture"in T,get:T=>T.refractionIntensityTexture,set:(T,Q)=>{T.refractionIntensityTexture=Q}},metadata:fe},_i,mi),O(a,null,gi,{kind:"accessor",name:"translucencyIntensityTexture",static:!1,private:!1,access:{has:T=>"translucencyIntensityTexture"in T,get:T=>T.translucencyIntensityTexture,set:(T,Q)=>{T.translucencyIntensityTexture=Q}},metadata:fe},pi,Ei),O(a,null,Si,{kind:"accessor",name:"translucencyColorTexture",static:!1,private:!1,access:{has:T=>"translucencyColorTexture"in T,get:T=>T.translucencyColorTexture,set:(T,Q)=>{T.translucencyColorTexture=Q}},metadata:fe},vi,Ri),O(a,null,Ci,{kind:"accessor",name:"useGltfStyleTextures",static:!1,private:!1,access:{has:T=>"useGltfStyleTextures"in T,get:T=>T.useGltfStyleTextures,set:(T,Q)=>{T.useGltfStyleTextures=Q}},metadata:fe},xi,Mi),O(null,null,Ce,{kind:"field",name:"_scatteringDiffusionProfileIndex",static:!1,private:!1,access:{has:T=>"_scatteringDiffusionProfileIndex"in T,get:T=>T._scatteringDiffusionProfileIndex,set:(T,Q)=>{T._scatteringDiffusionProfileIndex=Q}},metadata:fe},Le,Pe),O(null,null,De,{kind:"field",name:"refractionIntensity",static:!1,private:!1,access:{has:T=>"refractionIntensity"in T,get:T=>T.refractionIntensity,set:(T,Q)=>{T.refractionIntensity=Q}},metadata:fe},Ne,be),O(null,null,ne,{kind:"field",name:"translucencyIntensity",static:!1,private:!1,access:{has:T=>"translucencyIntensity"in T,get:T=>T.translucencyIntensity,set:(T,Q)=>{T.translucencyIntensity=Q}},metadata:fe},U,x),O(null,null,y,{kind:"field",name:"_volumeIndexOfRefraction",static:!1,private:!1,access:{has:T=>"_volumeIndexOfRefraction"in T,get:T=>T._volumeIndexOfRefraction,set:(T,Q)=>{T._volumeIndexOfRefraction=Q}},metadata:fe},ee,xe),O(null,null,Tt,{kind:"field",name:"minimumThickness",static:!1,private:!1,access:{has:T=>"minimumThickness"in T,get:T=>T.minimumThickness,set:(T,Q)=>{T.minimumThickness=Q}},metadata:fe},At,Ct),O(null,null,xt,{kind:"field",name:"maximumThickness",static:!1,private:!1,access:{has:T=>"maximumThickness"in T,get:T=>T.maximumThickness,set:(T,Q)=>{T.maximumThickness=Q}},metadata:fe},Lt,qt),O(null,null,wt,{kind:"field",name:"useThicknessAsDepth",static:!1,private:!1,access:{has:T=>"useThicknessAsDepth"in T,get:T=>T.useThicknessAsDepth,set:(T,Q)=>{T.useThicknessAsDepth=Q}},metadata:fe},jt,Zt),O(null,null,Jt,{kind:"field",name:"tintColor",static:!1,private:!1,access:{has:T=>"tintColor"in T,get:T=>T.tintColor,set:(T,Q)=>{T.tintColor=Q}},metadata:fe},$t,ei),O(null,null,ti,{kind:"field",name:"tintColorAtDistance",static:!1,private:!1,access:{has:T=>"tintColorAtDistance"in T,get:T=>T.tintColorAtDistance,set:(T,Q)=>{T.tintColorAtDistance=Q}},metadata:fe},ii,si),O(null,null,ni,{kind:"field",name:"dispersion",static:!1,private:!1,access:{has:T=>"dispersion"in T,get:T=>T.dispersion,set:(T,Q)=>{T.dispersion=Q}},metadata:fe},ri,ai),O(null,null,oi,{kind:"field",name:"diffusionDistance",static:!1,private:!1,access:{has:T=>"diffusionDistance"in T,get:T=>T.diffusionDistance,set:(T,Q)=>{T.diffusionDistance=Q}},metadata:fe},li,ci),O(null,null,Ti,{kind:"field",name:"translucencyColor",static:!1,private:!1,access:{has:T=>"translucencyColor"in T,get:T=>T.translucencyColor,set:(T,Q)=>{T.translucencyColor=Q}},metadata:fe},Ai,Ii),O(null,null,bi,{kind:"field",name:"applyAlbedoAfterSubSurface",static:!1,private:!1,access:{has:T=>"applyAlbedoAfterSubSurface"in T,get:T=>T.applyAlbedoAfterSubSurface,set:(T,Q)=>{T.applyAlbedoAfterSubSurface=Q}},metadata:fe},Di,Ni),O(null,null,yi,{kind:"field",name:"legacyTranslucency",static:!1,private:!1,access:{has:T=>"legacyTranslucency"in T,get:T=>T.legacyTranslucency,set:(T,Q)=>{T.legacyTranslucency=Q}},metadata:fe},Oi,Li),fe&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:fe})})(),a.DEFAULT_APPLY_ALBEDO_AFTERSUBSURFACE=!1,a.DEFAULT_LEGACY_TRANSLUCENCY=!1,a})();class M_ extends Nt{constructor(){super(...arguments),this.DETAIL=!1,this.DETAILDIRECTUV=0,this.DETAIL_NORMALBLENDMETHOD=0}}let b_=(()=>{var a,e,t,i;let s=Ut,n,l=[],r=[],o,c=[],f=[],u,d=[],_=[],g,E=[],m=[],S,C=[],p=[],M,R=[],b=[];return a=class extends s{get texture(){return X(this,e,"f")}set texture(L){W(this,e,L,"f")}get normalBlendMethod(){return X(this,t,"f")}set normalBlendMethod(L){W(this,t,L,"f")}get isEnabled(){return X(this,i,"f")}set isEnabled(L){W(this,i,L,"f")}_markAllSubMeshesAsTexturesDirty(){this._enable(this._isEnabled),this._internalMarkAllSubMeshesAsTexturesDirty()}isCompatible(){return!0}constructor(L,H=!0){super(L,"DetailMap",140,new M_,H),this._texture=null,e.set(this,v(this,l,void 0)),this.diffuseBlendLevel=(v(this,r),v(this,c,1)),this.roughnessBlendLevel=(v(this,f),v(this,d,1)),this.bumpLevel=(v(this,_),v(this,E,1)),this._normalBlendMethod=(v(this,m),de.MATERIAL_NORMALBLENDMETHOD_WHITEOUT),t.set(this,v(this,C,void 0)),this._isEnabled=(v(this,p),!1),i.set(this,v(this,R,!1)),this._internalMarkAllSubMeshesAsTexturesDirty=v(this,b),this._bindsMaterialValuesOnly=!0,this._internalMarkAllSubMeshesAsTexturesDirty=L._dirtyCallbacks[1]}isReadyForSubMesh(L,H,B){return this._isEnabled?!(L._areTexturesDirty&&H.texturesEnabled&&B.getCaps().standardDerivatives&&this._texture&&Y.DetailTextureEnabled&&!this._texture.isReady()):!0}prepareDefines(L,H){if(this._isEnabled){L.DETAIL_NORMALBLENDMETHOD=this._normalBlendMethod;const B=H.getEngine();L._areTexturesDirty&&(B.getCaps().standardDerivatives&&this._texture&&Y.DetailTextureEnabled&&this._isEnabled?(Ae(this._texture,L,"DETAIL"),L.DETAIL_NORMALBLENDMETHOD=this._normalBlendMethod):L.DETAIL=!1)}else L.DETAIL=!1}bindForSubMesh(L,H){if(!this._isEnabled)return;const B=this._material.isFrozen;(!L.useUbo||!B||!L.isSync)&&this._texture&&Y.DetailTextureEnabled&&(L.updateFloat4("vDetailInfos",this._texture.coordinatesIndex,this.diffuseBlendLevel,this.bumpLevel,this.roughnessBlendLevel),Ie(this._texture,L,"detail")),H.texturesEnabled&&this._texture&&Y.DetailTextureEnabled&&L.setTexture("detailSampler",this._texture)}hasTexture(L){return this._texture===L}getActiveTextures(L){this._texture&&L.push(this._texture)}getAnimatables(L){this._texture&&this._texture.animations&&this._texture.animations.length>0&&L.push(this._texture)}dispose(L){L&&this._texture?.dispose()}getClassName(){return"DetailMapConfiguration"}getSamplers(L){L.push("detailSampler")}getUniforms(){return{ubo:[{name:"vDetailInfos",size:4,type:"vec4"},{name:"detailMatrix",size:16,type:"mat4"}]}}},e=new WeakMap,t=new WeakMap,i=new WeakMap,(()=>{const D=typeof Symbol=="function"&&Symbol.metadata?Object.create(s[Symbol.metadata]??null):void 0;n=[Te("detailTexture"),z("_markAllSubMeshesAsTexturesDirty")],o=[k()],u=[k()],g=[k()],S=[k(),z("_markAllSubMeshesAsTexturesDirty")],M=[k(),z("_markAllSubMeshesAsTexturesDirty")],O(a,null,n,{kind:"accessor",name:"texture",static:!1,private:!1,access:{has:L=>"texture"in L,get:L=>L.texture,set:(L,H)=>{L.texture=H}},metadata:D},l,r),O(a,null,S,{kind:"accessor",name:"normalBlendMethod",static:!1,private:!1,access:{has:L=>"normalBlendMethod"in L,get:L=>L.normalBlendMethod,set:(L,H)=>{L.normalBlendMethod=H}},metadata:D},C,p),O(a,null,M,{kind:"accessor",name:"isEnabled",static:!1,private:!1,access:{has:L=>"isEnabled"in L,get:L=>L.isEnabled,set:(L,H)=>{L.isEnabled=H}},metadata:D},R,b),O(null,null,o,{kind:"field",name:"diffuseBlendLevel",static:!1,private:!1,access:{has:L=>"diffuseBlendLevel"in L,get:L=>L.diffuseBlendLevel,set:(L,H)=>{L.diffuseBlendLevel=H}},metadata:D},c,f),O(null,null,u,{kind:"field",name:"roughnessBlendLevel",static:!1,private:!1,access:{has:L=>"roughnessBlendLevel"in L,get:L=>L.roughnessBlendLevel,set:(L,H)=>{L.roughnessBlendLevel=H}},metadata:D},d,_),O(null,null,g,{kind:"field",name:"bumpLevel",static:!1,private:!1,access:{has:L=>"bumpLevel"in L,get:L=>L.bumpLevel,set:(L,H)=>{L.bumpLevel=H}},metadata:D},E,m),D&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:D})})(),a})();class D_ extends e_($d(Nt)){}class Vc extends Zd(D_){constructor(e){super(e),this.PBR=!0,this.NUM_SAMPLES="0",this.REALTIME_FILTERING=!1,this.IBL_CDF_FILTERING=!1,this.ALBEDO=!1,this.GAMMAALBEDO=!1,this.ALBEDODIRECTUV=0,this.VERTEXCOLOR=!1,this.BASE_WEIGHT=!1,this.BASE_WEIGHTDIRECTUV=0,this.BASE_DIFFUSE_ROUGHNESS=!1,this.BASE_DIFFUSE_ROUGHNESSDIRECTUV=0,this.BAKED_VERTEX_ANIMATION_TEXTURE=!1,this.AMBIENT=!1,this.AMBIENTDIRECTUV=0,this.AMBIENTINGRAYSCALE=!1,this.BENTNORMAL=!1,this.BENTNORMALDIRECTUV=0,this.OPACITY=!1,this.VERTEXALPHA=!1,this.OPACITYDIRECTUV=0,this.OPACITYRGB=!1,this.ALPHATEST=!1,this.DEPTHPREPASS=!1,this.ALPHABLEND=!1,this.ALPHAFROMALBEDO=!1,this.ALPHATESTVALUE="0.5",this.SPECULAROVERALPHA=!1,this.RADIANCEOVERALPHA=!1,this.ALPHAFRESNEL=!1,this.LINEARALPHAFRESNEL=!1,this.PREMULTIPLYALPHA=!1,this.EMISSIVE=!1,this.EMISSIVEDIRECTUV=0,this.GAMMAEMISSIVE=!1,this.REFLECTIVITY=!1,this.REFLECTIVITY_GAMMA=!1,this.REFLECTIVITYDIRECTUV=0,this.SPECULARTERM=!1,this.MICROSURFACEFROMREFLECTIVITYMAP=!1,this.MICROSURFACEAUTOMATIC=!1,this.LODBASEDMICROSFURACE=!1,this.MICROSURFACEMAP=!1,this.MICROSURFACEMAPDIRECTUV=0,this.METALLICWORKFLOW=!1,this.ROUGHNESSSTOREINMETALMAPALPHA=!1,this.ROUGHNESSSTOREINMETALMAPGREEN=!1,this.METALLNESSSTOREINMETALMAPBLUE=!1,this.AOSTOREINMETALMAPRED=!1,this.METALLIC_REFLECTANCE=!1,this.METALLIC_REFLECTANCE_GAMMA=!1,this.METALLIC_REFLECTANCEDIRECTUV=0,this.METALLIC_REFLECTANCE_USE_ALPHA_ONLY=!1,this.REFLECTANCE=!1,this.REFLECTANCE_GAMMA=!1,this.REFLECTANCEDIRECTUV=0,this.ENVIRONMENTBRDF=!1,this.ENVIRONMENTBRDF_RGBD=!1,this.NORMAL=!1,this.TANGENT=!1,this.BUMP=!1,this.BUMPDIRECTUV=0,this.OBJECTSPACE_NORMALMAP=!1,this.PARALLAX=!1,this.PARALLAX_RHS=!1,this.PARALLAXOCCLUSION=!1,this.NORMALXYSCALE=!0,this.LIGHTMAP=!1,this.LIGHTMAPDIRECTUV=0,this.USELIGHTMAPASSHADOWMAP=!1,this.GAMMALIGHTMAP=!1,this.RGBDLIGHTMAP=!1,this.REFLECTION=!1,this.REFLECTIONMAP_3D=!1,this.REFLECTIONMAP_SPHERICAL=!1,this.REFLECTIONMAP_PLANAR=!1,this.REFLECTIONMAP_CUBIC=!1,this.USE_LOCAL_REFLECTIONMAP_CUBIC=!1,this.REFLECTIONMAP_PROJECTION=!1,this.REFLECTIONMAP_SKYBOX=!1,this.REFLECTIONMAP_EXPLICIT=!1,this.REFLECTIONMAP_EQUIRECTANGULAR=!1,this.REFLECTIONMAP_EQUIRECTANGULAR_FIXED=!1,this.REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED=!1,this.INVERTCUBICMAP=!1,this.USESPHERICALFROMREFLECTIONMAP=!1,this.USEIRRADIANCEMAP=!1,this.USE_IRRADIANCE_DOMINANT_DIRECTION=!1,this.USESPHERICALINVERTEX=!1,this.REFLECTIONMAP_OPPOSITEZ=!1,this.LODINREFLECTIONALPHA=!1,this.GAMMAREFLECTION=!1,this.RGBDREFLECTION=!1,this.LINEARSPECULARREFLECTION=!1,this.RADIANCEOCCLUSION=!1,this.HORIZONOCCLUSION=!1,this.INSTANCES=!1,this.THIN_INSTANCES=!1,this.INSTANCESCOLOR=!1,this.NUM_BONE_INFLUENCERS=0,this.BonesPerMesh=0,this.BONETEXTURE=!1,this.BONES_VELOCITY_ENABLED=!1,this.NONUNIFORMSCALING=!1,this.MORPHTARGETS=!1,this.MORPHTARGETS_POSITION=!1,this.MORPHTARGETS_NORMAL=!1,this.MORPHTARGETS_TANGENT=!1,this.MORPHTARGETS_UV=!1,this.MORPHTARGETS_UV2=!1,this.MORPHTARGETS_COLOR=!1,this.MORPHTARGETTEXTURE_HASPOSITIONS=!1,this.MORPHTARGETTEXTURE_HASNORMALS=!1,this.MORPHTARGETTEXTURE_HASTANGENTS=!1,this.MORPHTARGETTEXTURE_HASUVS=!1,this.MORPHTARGETTEXTURE_HASUV2S=!1,this.MORPHTARGETTEXTURE_HASCOLORS=!1,this.NUM_MORPH_INFLUENCERS=0,this.MORPHTARGETS_TEXTURE=!1,this.MULTIVIEW=!1,this.ORDER_INDEPENDENT_TRANSPARENCY=!1,this.ORDER_INDEPENDENT_TRANSPARENCY_16BITS=!1,this.USEPHYSICALLIGHTFALLOFF=!1,this.USEGLTFLIGHTFALLOFF=!1,this.TWOSIDEDLIGHTING=!1,this.MIRRORED=!1,this.SHADOWFLOAT=!1,this.CLIPPLANE=!1,this.CLIPPLANE2=!1,this.CLIPPLANE3=!1,this.CLIPPLANE4=!1,this.CLIPPLANE5=!1,this.CLIPPLANE6=!1,this.POINTSIZE=!1,this.FOG=!1,this.LOGARITHMICDEPTH=!1,this.CAMERA_ORTHOGRAPHIC=!1,this.CAMERA_PERSPECTIVE=!1,this.AREALIGHTSUPPORTED=!0,this.FORCENORMALFORWARD=!1,this.SPECULARAA=!1,this.UNLIT=!1,this.DECAL_AFTER_DETAIL=!1,this.TEXTURE_REPETITION_MODE=0,this.DEBUGMODE=0,this.USE_VERTEX_PULLING=!1,this.VERTEX_PULLING_USE_INDEX_BUFFER=!1,this.VERTEX_PULLING_INDEX_BUFFER_32BITS=!1,this.RIGHT_HANDED=!1,this.CLUSTLIGHT_SLICES=0,this.CLUSTLIGHT_BATCH=0,this.rebuild()}reset(){super.reset(),this.ALPHATESTVALUE="0.5",this.PBR=!0,this.NORMALXYSCALE=!0}}class N_ extends t_(Vh){}let et=(()=>{var a,e;let t=N_,i,s=[],n=[];return a=class extends t{get realTimeFiltering(){return this._realTimeFiltering}set realTimeFiltering(r){this._realTimeFiltering=r,this.markAsDirty(1)}get realTimeFilteringQuality(){return this._realTimeFilteringQuality}set realTimeFilteringQuality(r){this._realTimeFilteringQuality=r,this.markAsDirty(1)}get canRenderToMRT(){return!0}get debugMode(){return X(this,e,"f")}set debugMode(r){W(this,e,r,"f")}constructor(r,o,c=!1){super(r,o,void 0,c||a.ForceGLSL),this._directIntensity=1,this._emissiveIntensity=1,this._environmentIntensity=1,this._specularIntensity=1,this._lightingInfos=new Bi(this._directIntensity,this._emissiveIntensity,this._environmentIntensity,this._specularIntensity),this._disableBumpMap=!1,this._albedoTexture=null,this._baseWeightTexture=null,this._baseDiffuseRoughnessTexture=null,this._ambientTexture=null,this._bentNormalTexture=null,this._ambientTextureStrength=1,this._ambientTextureImpactOnAnalyticalLights=a.DEFAULT_AO_ON_ANALYTICAL_LIGHTS,this._opacityTexture=null,this._reflectionTexture=null,this._emissiveTexture=null,this._reflectivityTexture=null,this._metallicTexture=null,this._metallic=null,this._roughness=null,this._metallicF0Factor=1,this._metallicReflectanceColor=oe.White(),this._useOnlyMetallicFromMetallicReflectanceTexture=!1,this._metallicReflectanceTexture=null,this._reflectanceTexture=null,this._microSurfaceTexture=null,this._bumpTexture=null,this._lightmapTexture=null,this._ambientColor=new oe(0,0,0),this._albedoColor=new oe(1,1,1),this._baseWeight=1,this._baseDiffuseRoughness=null,this._reflectivityColor=new oe(1,1,1),this._reflectionColor=new oe(1,1,1),this._emissiveColor=new oe(0,0,0),this._microSurface=.9,this._useLightmapAsShadowmap=!1,this._useHorizonOcclusion=!0,this._useRadianceOcclusion=!0,this._useAlphaFromAlbedoTexture=!1,this._useSpecularOverAlpha=!0,this._useMicroSurfaceFromReflectivityMapAlpha=!1,this._useRoughnessFromMetallicTextureAlpha=!0,this._useRoughnessFromMetallicTextureGreen=!1,this._useMetallnessFromMetallicTextureBlue=!1,this._useAmbientOcclusionFromMetallicTextureRed=!1,this._useAmbientInGrayScale=!1,this._useAutoMicroSurfaceFromReflectivityMap=!1,this._lightFalloff=a.LIGHTFALLOFF_PHYSICAL,this._useRadianceOverAlpha=!0,this._useObjectSpaceNormalMap=!1,this._useParallax=!1,this._useParallaxOcclusion=!1,this._parallaxScaleBias=.05,this._disableLighting=!1,this._maxSimultaneousLights=4,this._invertNormalMapX=!1,this._invertNormalMapY=!1,this._twoSidedLighting=!1,this._alphaCutOff=.4,this._useAlphaFresnel=!1,this._useLinearAlphaFresnel=!1,this._environmentBRDFTexture=null,this._forceIrradianceInFragment=!1,this._realTimeFiltering=!1,this._realTimeFilteringQuality=8,this._forceNormalForward=!1,this._enableSpecularAntiAliasing=!1,this._renderTargets=new gl(16),this._globalAmbientColor=new oe(0,0,0),this._unlit=!1,this._applyDecalMapAfterDetailMap=!1,this._debugMode=0,this._breakShaderLoadedCheck=!1,this._vertexPullingMetadata=null,e.set(this,v(this,s,0)),this.debugLimit=(v(this,n),-1),this.debugFactor=1,this._cacheHasRenderTargetTextures=!1,this.brdf=new g_(this),this.clearCoat=new E_(this),this.iridescence=new A_(this),this.anisotropy=new S_(this),this.sheen=new R_(this),this.subSurface=new x_(this),this.detailMap=new b_(this),this._attachImageProcessingConfiguration(null),this.getRenderTargetTextures=()=>(this._renderTargets.reset(),Y.ReflectionTextureEnabled&&this._reflectionTexture&&this._reflectionTexture.isRenderTarget&&this._renderTargets.push(this._reflectionTexture),this._eventInfo.renderTargets=this._renderTargets,this._callbackPluginEventFillRenderTargetTextures(this._eventInfo),this._renderTargets),this._environmentBRDFTexture=Oc(this.getScene()),this.prePassConfiguration=new Lc}get hasRenderTargetTextures(){return Y.ReflectionTextureEnabled&&this._reflectionTexture&&this._reflectionTexture.isRenderTarget?!0:this._cacheHasRenderTargetTextures}get isPrePassCapable(){return!this.disableDepthWrite}getClassName(){return"PBRBaseMaterial"}get _disableAlphaBlending(){return this._transparencyMode===a.PBRMATERIAL_OPAQUE||this._transparencyMode===a.PBRMATERIAL_ALPHATEST||this.subSurface?.disableAlphaBlending}needAlphaBlending(){return this._hasTransparencyMode?this._transparencyModeIsBlend:this._disableAlphaBlending?!1:this.alpha<1||this._opacityTexture!=null||this._shouldUseAlphaFromAlbedoTexture()}needAlphaTesting(){return this._hasTransparencyMode?this._transparencyModeIsTest:this.subSurface?.disableAlphaBlending?!1:this._hasAlphaChannel()&&(this._transparencyMode==null||this._transparencyMode===a.PBRMATERIAL_ALPHATEST)}_shouldUseAlphaFromAlbedoTexture(){return this._albedoTexture!=null&&this._albedoTexture.hasAlpha&&this._useAlphaFromAlbedoTexture&&this._transparencyMode!==a.PBRMATERIAL_OPAQUE}_hasAlphaChannel(){return this._albedoTexture!=null&&this._albedoTexture.hasAlpha||this._opacityTexture!=null}getAlphaTestTexture(){return this._albedoTexture}_getAlphaTestFactor(){const r=this.getScene().getEngine(),o=this._useParallax&&!!this._bumpTexture&&Y.BumpTextureEnabled&&!this._disableBumpMap&&r.getCaps().standardDerivatives,c=this.textureRepetitionMode!==0&&(r.version>1||r.isWebGPU);return!this.customShaderNameResolve&&!o&&!c&&!this.subSurface?._linkRefractionWithTransparency&&this.debugMode!==88&&Y.DiffuseTextureEnabled&&this.getScene().texturesEnabled&&!(this._opacityTexture&&Y.OpacityTextureEnabled)&&!this._useAlphaFresnel&&!this._useLinearAlphaFresnel?this.alpha:1}_isEffectivelyUnlit(r){return this._unlit||(this.pointsCloud||this.wireframe)&&!r.isVerticesDataPresent(A.NormalKind)}_isBentNormalTextureEnabled(r){const o=this.getScene();return!!(this._bentNormalTexture&&!this._isEffectivelyUnlit(r)&&o.texturesEnabled&&Y.BentNormalTextureEnabled&&Y.ReflectionTextureEnabled&&this._getReflectionTexture()&&o.getEngine().getCaps().standardDerivatives&&(this._ambientTexture&&Y.AmbientTextureEnabled||this._metallicTexture&&this._useAmbientOcclusionFromMetallicTextureRed&&Y.SpecularTextureEnabled))}isReadyForSubMesh(r,o,c){this._uniformBufferLayoutBuilt||this.buildUniformLayout();const f=o._drawWrapper;if(f.effect&&this.isFrozen&&f._wasPreviouslyReady&&f._wasPreviouslyUsingInstances===c)return!0;o.materialDefines||(this._callbackPluginEventGeneric(4,this._eventInfo),o.materialDefines=new Vc(this._eventInfo.defineNames));const u=o.materialDefines;if(this._bentNormalTexture&&u.UNLIT!==this._isEffectivelyUnlit(r)&&(u.markAsTexturesDirty(),u.markAsMiscDirty()),this._isReadyForSubMesh(o))return!0;const d=this.getScene(),_=d.getEngine();if(u._areTexturesDirty&&(this._eventInfo.hasRenderTargetTextures=!1,this._callbackPluginEventHasRenderTargetTextures(this._eventInfo),this._cacheHasRenderTargetTextures=this._eventInfo.hasRenderTargetTextures,d.texturesEnabled)){if(this._albedoTexture&&Y.DiffuseTextureEnabled&&!this._albedoTexture.isReadyOrNotBlocking()||this._baseWeightTexture&&Y.BaseWeightTextureEnabled&&!this._baseWeightTexture.isReadyOrNotBlocking()||this._baseDiffuseRoughnessTexture&&Y.BaseDiffuseRoughnessTextureEnabled&&!this._baseDiffuseRoughnessTexture.isReadyOrNotBlocking()||this._ambientTexture&&Y.AmbientTextureEnabled&&!this._ambientTexture.isReadyOrNotBlocking()||this._bentNormalTexture&&this._isBentNormalTextureEnabled(r)&&!this._bentNormalTexture.isReadyOrNotBlocking()||this._opacityTexture&&Y.OpacityTextureEnabled&&!this._opacityTexture.isReadyOrNotBlocking())return!1;const C=this._getReflectionTexture();if(C&&Y.ReflectionTextureEnabled){if(!C.isReadyOrNotBlocking())return!1;if(C.irradianceTexture){if(!C.irradianceTexture.isReadyOrNotBlocking())return!1}else if(!C.sphericalPolynomial&&C.getInternalTexture()?._sphericalPolynomialPromise)return!1}if(this._lightmapTexture&&Y.LightmapTextureEnabled&&!this._lightmapTexture.isReadyOrNotBlocking()||this._emissiveTexture&&Y.EmissiveTextureEnabled&&!this._emissiveTexture.isReadyOrNotBlocking())return!1;if(Y.SpecularTextureEnabled){if(this._metallicTexture){if(!this._metallicTexture.isReadyOrNotBlocking())return!1}else if(this._reflectivityTexture&&!this._reflectivityTexture.isReadyOrNotBlocking())return!1;if(this._metallicReflectanceTexture&&!this._metallicReflectanceTexture.isReadyOrNotBlocking()||this._reflectanceTexture&&!this._reflectanceTexture.isReadyOrNotBlocking()||this._microSurfaceTexture&&!this._microSurfaceTexture.isReadyOrNotBlocking())return!1}if(_.getCaps().standardDerivatives&&this._bumpTexture&&Y.BumpTextureEnabled&&!this._disableBumpMap&&!this._bumpTexture.isReady()||this._environmentBRDFTexture&&Y.ReflectionTextureEnabled&&!this._environmentBRDFTexture.isReady())return!1}if(this._eventInfo.isReadyForSubMesh=!0,this._eventInfo.defines=u,this._eventInfo.subMesh=o,this._callbackPluginEventIsReadyForSubMesh(this._eventInfo),!this._eventInfo.isReadyForSubMesh||u._areImageProcessingDirty&&this._imageProcessingConfiguration&&!this._imageProcessingConfiguration.isReady())return!1;if(u.AREALIGHTUSED||u.CLUSTLIGHT_BATCH){for(let C=0;C<r.lightSources.length;C++)if(!r.lightSources[C]._isReady())return!1}if(!_.getCaps().standardDerivatives&&!r.isVerticesDataPresent(A.NormalKind)&&(r.createNormals(!0),se.Warn("PBRMaterial: Normals have been created for the mesh: "+r.name)),!fh(d,r,this._maxSimultaneousLights,this._disableLighting))return!1;const g=o.effect,E=u._areLightsDisposed,m=this._prepareEffect(r,o.getRenderingMesh(),u,this.onCompiled,this.onError,c,null);let S=!1;if(m)if(this._notifyEffectCreated(m,o),this.allowShaderHotSwapping&&g&&!m.isReady()){if(u.markAsUnprocessed(),S=this.isFrozen,E)return u._areLightsDisposed=!0,!1}else d.resetCachedMaterial(),o.setEffect(m,u,this._materialContext);return!o.effect||!o.effect.isReady()?!1:(u._renderId=d.getRenderId(),f._wasPreviouslyReady=!S,f._wasPreviouslyUsingInstances=!!c,this._checkScenePerformancePriority(),!0)}isMetallicWorkflow(){return!!(this._metallic!=null||this._roughness!=null||this._metallicTexture)}_prepareEffect(r,o,c,f=null,u=null,d=null,_=null){if(this._prepareDefines(r,o,c,d,_),!c.isDirty)return null;c.markAsProcessed();const E=this.getScene().getEngine(),m=new uh;let S=0;c.USESPHERICALINVERTEX&&m.addFallback(S++,"USESPHERICALINVERTEX"),c.FOG&&m.addFallback(S,"FOG"),c.SPECULARAA&&m.addFallback(S,"SPECULARAA"),c.POINTSIZE&&m.addFallback(S,"POINTSIZE"),c.LOGARITHMICDEPTH&&m.addFallback(S,"LOGARITHMICDEPTH"),c.PARALLAX&&m.addFallback(S,"PARALLAX"),c.PARALLAX_RHS&&m.addFallback(S,"PARALLAX_RHS"),c.PARALLAXOCCLUSION&&m.addFallback(S++,"PARALLAXOCCLUSION"),c.ENVIRONMENTBRDF&&m.addFallback(S++,"ENVIRONMENTBRDF"),c.TANGENT&&m.addFallback(S++,"TANGENT"),c.BUMP&&m.addFallback(S++,"BUMP"),S=hh(c,m,this._maxSimultaneousLights,S),c.SPECULARTERM&&m.addFallback(S++,"SPECULARTERM"),c.USESPHERICALFROMREFLECTIONMAP&&m.addFallback(S++,"USESPHERICALFROMREFLECTIONMAP"),c.USEIRRADIANCEMAP&&m.addFallback(S++,"USEIRRADIANCEMAP"),c.LIGHTMAP&&m.addFallback(S++,"LIGHTMAP"),c.NORMAL&&m.addFallback(S++,"NORMAL"),c.AMBIENT&&m.addFallback(S++,"AMBIENT"),c.EMISSIVE&&m.addFallback(S++,"EMISSIVE"),c.VERTEXCOLOR&&m.addFallback(S++,"VERTEXCOLOR"),c.MORPHTARGETS&&m.addFallback(S++,"MORPHTARGETS"),c.MULTIVIEW&&m.addFallback(0,"MULTIVIEW");const C=[A.PositionKind];c.NORMAL&&C.push(A.NormalKind),c.TANGENT&&C.push(A.TangentKind);for(let F=1;F<=6;++F)c["UV"+F]&&C.push(`uv${F===1?"":F}`);c.VERTEXCOLOR&&C.push(A.ColorKind),dh(C,r,c,m),_h(C,c),mh(C,r,c),gh(C,r,c);let p="pbr";const M=["world","view","viewProjection","vEyePosition","vLightsType","vAmbientColor","vAlbedoColor","baseWeight","baseDiffuseRoughness","vReflectivityColor","vMetallicReflectanceFactors","vEmissiveColor","visibility","vFogInfos","vFogColor","pointSize","vAlbedoInfos","vBaseWeightInfos","vBaseDiffuseRoughnessInfos","vAmbientInfos","vBentNormalInfos","vOpacityInfos","vEmissiveInfos","vReflectivityInfos","vMetallicReflectanceInfos","vReflectanceInfos","vMicroSurfaceSamplerInfos","vBumpInfos","vLightmapInfos","mBones","albedoMatrix","baseWeightMatrix","baseDiffuseRoughnessMatrix","ambientMatrix","bentNormalMatrix","opacityMatrix","emissiveMatrix","reflectivityMatrix","normalMatrix","microSurfaceSamplerMatrix","bumpMatrix","lightmapMatrix","metallicReflectanceMatrix","reflectanceMatrix","vLightingIntensity","logarithmicDepthConstant","vTangentSpaceParams","boneTextureInfo","vDebugMode","morphTargetTextureInfo","morphTargetTextureIndices","cameraInfo","vTextureRepetitionHexTilingParams"],R=["albedoSampler","baseWeightSampler","baseDiffuseRoughnessSampler","reflectivitySampler","ambientSampler","bentNormalSampler","emissiveSampler","bumpSampler","lightmapSampler","opacitySampler","microSurfaceSampler","environmentBrdfSampler","boneSampler","metallicReflectanceSampler","reflectanceSampler","morphTargets","oitDepthSampler","oitFrontColorSampler","areaLightsLTC1Sampler","areaLightsLTC2Sampler"];ph(M,R);const b=["Material","Scene","Mesh"],D={maxSimultaneousLights:this._maxSimultaneousLights,maxSimultaneousMorphTargets:c.NUM_MORPH_INFLUENCERS};if(this._eventInfo.fallbacks=m,this._eventInfo.fallbackRank=S,this._eventInfo.defines=c,this._eventInfo.uniforms=M,this._eventInfo.attributes=C,this._eventInfo.samplers=R,this._eventInfo.uniformBuffersNames=b,this._eventInfo.customCode=void 0,this._eventInfo.mesh=r,this._eventInfo.indexParameters=D,this._callbackPluginEventGeneric(128,this._eventInfo),Ht.AddUniformsAndSamplers(M,R),Lc.AddUniforms(M),Eh(M),this._useVertexPulling){const F=o?.geometry;F&&(this._vertexPullingMetadata=Th(F),this._vertexPullingMetadata&&this._vertexPullingMetadata.forEach((j,ce)=>{M.push(`vp_${ce}_info`)}))}else this._vertexPullingMetadata=null;ms&&(ms.PrepareUniforms(M,c),ms.PrepareSamplers(R,c)),Ah({uniformsNames:M,uniformBuffersNames:b,samplers:R,defines:c,maxSimultaneousLights:this._maxSimultaneousLights,shaderLanguage:this._shaderLanguage});const L={};this.customShaderNameResolve&&(p=this.customShaderNameResolve(p,M,b,R,c,C,L));const H=c.toString(),B=E.createEffect(p,{attributes:C,uniformsNames:M,uniformBuffersNames:b,samplers:R,defines:H,fallbacks:m,onCompiled:f,onError:u,indexParameters:D,processFinalCode:L.processFinalCode,processCodeAfterIncludes:this._eventInfo.customCode,multiTarget:c.PREPASS,shaderLanguage:this._shaderLanguage,extraInitializationsAsync:a._ShaderLoader.getLoadCallback(this._shaderLanguage)},E);return this._eventInfo.customCode=void 0,B}_prepareDefines(r,o,c,f=null,u=null){const d=o.hasThinInstances,_=this.getScene(),g=_.getEngine();Ih(_,r,c,!0,this._maxSimultaneousLights,this._disableLighting),c._needNormals=!0,Sh(_,c);const E=this.needAlphaBlendingForMesh(r)&&this.getScene().useOrderIndependentTransparency;if(vh(_,c,this.canRenderToMRT&&!E),Rh(_,c,E),Ht.PrepareDefines(g.currentRenderPassId,r,c),c.METALLICWORKFLOW=this.isMetallicWorkflow(),c._areTexturesDirty){c._needUVs=!1;for(let m=1;m<=6;++m)c["MAINUV"+m]=!1;if(c.BENTNORMAL=!1,c.BENTNORMALDIRECTUV=0,_.texturesEnabled){c.ALBEDODIRECTUV=0,c.BASE_WEIGHTDIRECTUV=0,c.BASE_DIFFUSE_ROUGHNESSDIRECTUV=0,c.AMBIENTDIRECTUV=0,c.BENTNORMALDIRECTUV=0,c.OPACITYDIRECTUV=0,c.EMISSIVEDIRECTUV=0,c.REFLECTIVITYDIRECTUV=0,c.MICROSURFACEMAPDIRECTUV=0,c.METALLIC_REFLECTANCEDIRECTUV=0,c.REFLECTANCEDIRECTUV=0,c.BUMPDIRECTUV=0,c.LIGHTMAPDIRECTUV=0,g.getCaps().textureLOD&&(c.LODBASEDMICROSFURACE=!0),this._albedoTexture&&Y.DiffuseTextureEnabled?(Ae(this._albedoTexture,c,"ALBEDO"),c.GAMMAALBEDO=this._albedoTexture.gammaSpace):c.ALBEDO=!1,this._baseWeightTexture&&Y.BaseWeightTextureEnabled?Ae(this._baseWeightTexture,c,"BASE_WEIGHT"):c.BASE_WEIGHT=!1,this._baseDiffuseRoughnessTexture&&Y.BaseDiffuseRoughnessTextureEnabled?Ae(this._baseDiffuseRoughnessTexture,c,"BASE_DIFFUSE_ROUGHNESS"):c.BASE_DIFFUSE_ROUGHNESS=!1,this._ambientTexture&&Y.AmbientTextureEnabled?(Ae(this._ambientTexture,c,"AMBIENT"),c.AMBIENTINGRAYSCALE=this._useAmbientInGrayScale):c.AMBIENT=!1,this._opacityTexture&&Y.OpacityTextureEnabled?(Ae(this._opacityTexture,c,"OPACITY"),c.OPACITYRGB=this._opacityTexture.getAlphaFromRGB):c.OPACITY=!1;const m=this._getReflectionTexture(),S=this._forceIrradianceInFragment||this.realTimeFiltering||this._twoSidedLighting||g.getCaps().maxVaryingVectors<=8||this._baseDiffuseRoughnessTexture!=null;Ch(_,m,c,this.realTimeFiltering,this.realTimeFilteringQuality,!S),this._bentNormalTexture&&this._isBentNormalTextureEnabled(r)&&c.REFLECTION&&Ae(this._bentNormalTexture,c,"BENTNORMAL"),this._lightmapTexture&&Y.LightmapTextureEnabled?(Ae(this._lightmapTexture,c,"LIGHTMAP"),c.USELIGHTMAPASSHADOWMAP=this._useLightmapAsShadowmap,c.GAMMALIGHTMAP=this._lightmapTexture.gammaSpace,c.RGBDLIGHTMAP=this._lightmapTexture.isRGBD):c.LIGHTMAP=!1,this._emissiveTexture&&Y.EmissiveTextureEnabled?(Ae(this._emissiveTexture,c,"EMISSIVE"),c.GAMMAEMISSIVE=this._emissiveTexture.gammaSpace):c.EMISSIVE=!1,Y.SpecularTextureEnabled?(this._metallicTexture?(Ae(this._metallicTexture,c,"REFLECTIVITY"),c.ROUGHNESSSTOREINMETALMAPALPHA=this._useRoughnessFromMetallicTextureAlpha,c.ROUGHNESSSTOREINMETALMAPGREEN=!this._useRoughnessFromMetallicTextureAlpha&&this._useRoughnessFromMetallicTextureGreen,c.METALLNESSSTOREINMETALMAPBLUE=this._useMetallnessFromMetallicTextureBlue,c.AOSTOREINMETALMAPRED=this._useAmbientOcclusionFromMetallicTextureRed,c.REFLECTIVITY_GAMMA=!1):this._reflectivityTexture?(Ae(this._reflectivityTexture,c,"REFLECTIVITY"),c.MICROSURFACEFROMREFLECTIVITYMAP=this._useMicroSurfaceFromReflectivityMapAlpha,c.MICROSURFACEAUTOMATIC=this._useAutoMicroSurfaceFromReflectivityMap,c.REFLECTIVITY_GAMMA=this._reflectivityTexture.gammaSpace):c.REFLECTIVITY=!1,this._metallicReflectanceTexture||this._reflectanceTexture?(c.METALLIC_REFLECTANCE_USE_ALPHA_ONLY=this._useOnlyMetallicFromMetallicReflectanceTexture,this._metallicReflectanceTexture?(Ae(this._metallicReflectanceTexture,c,"METALLIC_REFLECTANCE"),c.METALLIC_REFLECTANCE_GAMMA=this._metallicReflectanceTexture.gammaSpace):c.METALLIC_REFLECTANCE=!1,this._reflectanceTexture&&(!this._metallicReflectanceTexture||this._metallicReflectanceTexture&&this._useOnlyMetallicFromMetallicReflectanceTexture)?(Ae(this._reflectanceTexture,c,"REFLECTANCE"),c.REFLECTANCE_GAMMA=this._reflectanceTexture.gammaSpace):c.REFLECTANCE=!1):(c.METALLIC_REFLECTANCE=!1,c.REFLECTANCE=!1),this._microSurfaceTexture?Ae(this._microSurfaceTexture,c,"MICROSURFACEMAP"):c.MICROSURFACEMAP=!1):(c.REFLECTIVITY=!1,c.MICROSURFACEMAP=!1),g.getCaps().standardDerivatives&&this._bumpTexture&&Y.BumpTextureEnabled&&!this._disableBumpMap?(Ae(this._bumpTexture,c,"BUMP"),this._useParallax&&this._albedoTexture&&Y.DiffuseTextureEnabled?(c.PARALLAX=!0,c.PARALLAX_RHS=_.useRightHandedSystem,c.PARALLAXOCCLUSION=!!this._useParallaxOcclusion):c.PARALLAX=!1,c.OBJECTSPACE_NORMALMAP=this._useObjectSpaceNormalMap):(c.BUMP=!1,c.PARALLAX=!1,c.PARALLAX_RHS=!1,c.PARALLAXOCCLUSION=!1,c.OBJECTSPACE_NORMALMAP=!1),this._environmentBRDFTexture&&Y.ReflectionTextureEnabled?(c.ENVIRONMENTBRDF=!0,c.ENVIRONMENTBRDF_RGBD=this._environmentBRDFTexture.isRGBD):(c.ENVIRONMENTBRDF=!1,c.ENVIRONMENTBRDF_RGBD=!1),this._shouldUseAlphaFromAlbedoTexture()?c.ALPHAFROMALBEDO=!0:c.ALPHAFROMALBEDO=!1}c.SPECULAROVERALPHA=this._useSpecularOverAlpha,this._lightFalloff===a.LIGHTFALLOFF_STANDARD?(c.USEPHYSICALLIGHTFALLOFF=!1,c.USEGLTFLIGHTFALLOFF=!1):this._lightFalloff===a.LIGHTFALLOFF_GLTF?(c.USEPHYSICALLIGHTFALLOFF=!1,c.USEGLTFLIGHTFALLOFF=!0):(c.USEPHYSICALLIGHTFALLOFF=!0,c.USEGLTFLIGHTFALLOFF=!1),c.RADIANCEOVERALPHA=this._useRadianceOverAlpha,!this.backFaceCulling&&this._twoSidedLighting?c.TWOSIDEDLIGHTING=!0:c.TWOSIDEDLIGHTING=!1,c.MIRRORED=!!_._mirroredCameraPosition,c.SPECULARAA=g.getCaps().standardDerivatives&&this._enableSpecularAntiAliasing}(c._areTexturesDirty||c._areMiscDirty)&&(c.ALPHATESTVALUE=`${this._alphaCutOff}${this._alphaCutOff%1===0?".":""}`,c.PREMULTIPLYALPHA=this.alphaMode===7||this.alphaMode===8,c.ALPHABLEND=this.needAlphaBlendingForMesh(r),c.ALPHAFRESNEL=this._useAlphaFresnel||this._useLinearAlphaFresnel,c.LINEARALPHAFRESNEL=this._useLinearAlphaFresnel),c._areTexturesDirty&&(c.TEXTURE_REPETITION_MODE=g.version>1||g.isWebGPU?this.textureRepetitionMode:0),c._areImageProcessingDirty&&this._imageProcessingConfiguration&&this._imageProcessingConfiguration.prepareDefines(c),c.FORCENORMALFORWARD=this._forceNormalForward,c.RADIANCEOCCLUSION=this._useRadianceOcclusion,c.HORIZONOCCLUSION=this._useHorizonOcclusion,c._areMiscDirty&&(xh(r,_,this._useLogarithmicDepth,this.pointsCloud,this.fogEnabled,this.needAlphaTestingForMesh(r),c,this._applyDecalMapAfterDetailMap,this._useVertexPulling,o,this._isVertexOutputInvariant),c.UNLIT=this._isEffectivelyUnlit(r),c.DEBUGMODE=this._debugMode),Mh(_,g,this,c,!!f,u,d),this._eventInfo.defines=c,this._eventInfo.mesh=r,this._callbackPluginEventPrepareDefinesBeforeAttributes(this._eventInfo),bh(r,c,!0,!0,!0,this._transparencyMode!==a.PBRMATERIAL_OPAQUE),this._callbackPluginEventPrepareDefines(this._eventInfo)}forceCompilation(r,o,c){const f={clipPlane:!1,useInstances:!1,...c};this._uniformBufferLayoutBuilt||this.buildUniformLayout(),this._callbackPluginEventGeneric(4,this._eventInfo),(()=>{if(this._breakShaderLoadedCheck)return;const d=new Vc(this._eventInfo.defineNames),_=this._prepareEffect(r,r,d,void 0,void 0,f.useInstances,f.clipPlane);this._notifyEffectCreated(_,null),_.isReady()?o&&o(this):_.onCompileObservable.add(()=>{o&&o(this)})})()}buildUniformLayout(){const r=this._uniformBuffer;r.addUniform("vAlbedoInfos",2),r.addUniform("vBaseWeightInfos",2),r.addUniform("vBaseDiffuseRoughnessInfos",2),r.addUniform("vAmbientInfos",4),r.addUniform("vBentNormalInfos",2),r.addUniform("vOpacityInfos",2),r.addUniform("vEmissiveInfos",2),r.addUniform("vLightmapInfos",2),r.addUniform("vReflectivityInfos",3),r.addUniform("vMicroSurfaceSamplerInfos",2),r.addUniform("vBumpInfos",3),r.addUniform("albedoMatrix",16),r.addUniform("baseWeightMatrix",16),r.addUniform("baseDiffuseRoughnessMatrix",16),r.addUniform("ambientMatrix",16),r.addUniform("bentNormalMatrix",16),r.addUniform("opacityMatrix",16),r.addUniform("emissiveMatrix",16),r.addUniform("lightmapMatrix",16),r.addUniform("reflectivityMatrix",16),r.addUniform("microSurfaceSamplerMatrix",16),r.addUniform("bumpMatrix",16),r.addUniform("vTangentSpaceParams",2),r.addUniform("vAlbedoColor",4),r.addUniform("baseWeight",1),r.addUniform("baseDiffuseRoughness",1),r.addUniform("vLightingIntensity",4),r.addUniform("pointSize",1),r.addUniform("vReflectivityColor",4),r.addUniform("vEmissiveColor",3),r.addUniform("vAmbientColor",3),r.addUniform("vDebugMode",2),r.addUniform("vMetallicReflectanceFactors",4),r.addUniform("vMetallicReflectanceInfos",2),r.addUniform("metallicReflectanceMatrix",16),r.addUniform("vReflectanceInfos",2),r.addUniform("reflectanceMatrix",16),r.addUniform("cameraInfo",4),r.addUniform("vTextureRepetitionHexTilingParams",4),Dh(r,!0,!0,!0,!0,!0),super.buildUniformLayout()}bindForSubMesh(r,o,c){const f=this.getScene(),u=c.materialDefines;if(!u)return;const d=c.effect;if(!d)return;this._activeEffect=d,o.getMeshUniformBuffer().bindToEffect(d,"Mesh"),o.transferToEffect(r);const _=f.getEngine();this._uniformBuffer.bindToEffect(d,"Material"),this.prePassConfiguration.bindForSubMesh(this._activeEffect,f,o,r,this.isFrozen),Ht.Bind(_.currentRenderPassId,this._activeEffect,o,r,this);const g=f.activeCamera;g?this._uniformBuffer.updateFloat4("cameraInfo",g.minZ,g.maxZ,0,0):this._uniformBuffer.updateFloat4("cameraInfo",0,0,0,0);const E=this.textureRepetitionHexTilingParams;this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams",E[0],E[1],E[2],E[3]),this._eventInfo.subMesh=c,this._callbackPluginEventHardBindForSubMesh(this._eventInfo),u.OBJECTSPACE_NORMALMAP&&(r.toNormalMatrix(this._normalMatrix),this.bindOnlyNormalMatrix(this._normalMatrix));const m=this._mustRebind(f,d,c,o.visibility),S=_._features.needToAlwaysBindUniformBuffers;Nh(o,this._activeEffect,this.prePassConfiguration),this._vertexPullingMetadata&&yh(this._activeEffect,this._vertexPullingMetadata);let C=null;const p=this._uniformBuffer;if(m){if(this.bindViewProjection(d),C=this._getReflectionTexture(),!p.useUbo||!this.isFrozen||!p.isSync||c._drawWrapper._forceRebindOnNextCall){if(f.texturesEnabled&&(this._albedoTexture&&Y.DiffuseTextureEnabled&&(p.updateFloat2("vAlbedoInfos",this._albedoTexture.coordinatesIndex,this._albedoTexture.level),Ie(this._albedoTexture,p,"albedo")),this._baseWeightTexture&&Y.BaseWeightTextureEnabled&&(p.updateFloat2("vBaseWeightInfos",this._baseWeightTexture.coordinatesIndex,this._baseWeightTexture.level),Ie(this._baseWeightTexture,p,"baseWeight")),this._baseDiffuseRoughnessTexture&&Y.BaseDiffuseRoughnessTextureEnabled&&(p.updateFloat2("vBaseDiffuseRoughnessInfos",this._baseDiffuseRoughnessTexture.coordinatesIndex,this._baseDiffuseRoughnessTexture.level),Ie(this._baseDiffuseRoughnessTexture,p,"baseDiffuseRoughness")),this._ambientTexture&&Y.AmbientTextureEnabled&&(p.updateFloat4("vAmbientInfos",this._ambientTexture.coordinatesIndex,this._ambientTexture.level,this._ambientTextureStrength,this._ambientTextureImpactOnAnalyticalLights),Ie(this._ambientTexture,p,"ambient")),u.BENTNORMAL&&this._bentNormalTexture&&(p.updateFloat2("vBentNormalInfos",this._bentNormalTexture.coordinatesIndex,this._bentNormalTexture.level),Ie(this._bentNormalTexture,p,"bentNormal")),this._opacityTexture&&Y.OpacityTextureEnabled&&(p.updateFloat2("vOpacityInfos",this._opacityTexture.coordinatesIndex,this._opacityTexture.level),Ie(this._opacityTexture,p,"opacity")),this._emissiveTexture&&Y.EmissiveTextureEnabled&&(p.updateFloat2("vEmissiveInfos",this._emissiveTexture.coordinatesIndex,this._emissiveTexture.level),Ie(this._emissiveTexture,p,"emissive")),this._lightmapTexture&&Y.LightmapTextureEnabled&&(p.updateFloat2("vLightmapInfos",this._lightmapTexture.coordinatesIndex,this._lightmapTexture.level),Ie(this._lightmapTexture,p,"lightmap")),Y.SpecularTextureEnabled&&(this._metallicTexture?(p.updateFloat3("vReflectivityInfos",this._metallicTexture.coordinatesIndex,this._metallicTexture.level,this._ambientTextureStrength),Ie(this._metallicTexture,p,"reflectivity")):this._reflectivityTexture&&(p.updateFloat3("vReflectivityInfos",this._reflectivityTexture.coordinatesIndex,this._reflectivityTexture.level,1),Ie(this._reflectivityTexture,p,"reflectivity")),this._metallicReflectanceTexture&&(p.updateFloat2("vMetallicReflectanceInfos",this._metallicReflectanceTexture.coordinatesIndex,this._metallicReflectanceTexture.level),Ie(this._metallicReflectanceTexture,p,"metallicReflectance")),this._reflectanceTexture&&u.REFLECTANCE&&(p.updateFloat2("vReflectanceInfos",this._reflectanceTexture.coordinatesIndex,this._reflectanceTexture.level),Ie(this._reflectanceTexture,p,"reflectance")),this._microSurfaceTexture&&(p.updateFloat2("vMicroSurfaceSamplerInfos",this._microSurfaceTexture.coordinatesIndex,this._microSurfaceTexture.level),Ie(this._microSurfaceTexture,p,"microSurfaceSampler"))),this._bumpTexture&&_.getCaps().standardDerivatives&&Y.BumpTextureEnabled&&!this._disableBumpMap&&(p.updateFloat3("vBumpInfos",this._bumpTexture.coordinatesIndex,this._bumpTexture.level,this._parallaxScaleBias),Ie(this._bumpTexture,p,"bump")),(u.BUMP||u.BENTNORMAL)&&(f._mirroredCameraPosition?p.updateFloat2("vTangentSpaceParams",this._invertNormalMapX?1:-1,this._invertNormalMapY?1:-1):p.updateFloat2("vTangentSpaceParams",this._invertNormalMapX?-1:1,this._invertNormalMapY?-1:1)),Oh(f,u,p,this._reflectionColor,C,this.realTimeFiltering,!0,!0,!0,!0,!0)),this.pointsCloud&&p.updateFloat("pointSize",this.pointSize),u.METALLICWORKFLOW){Mt.Color4[0].r=this._metallic===void 0||this._metallic===null?1:this._metallic,Mt.Color4[0].g=this._roughness===void 0||this._roughness===null?1:this._roughness;const M=this.subSurface?._indexOfRefraction??1.5,R=1;Mt.Color4[0].b=M;const b=Math.pow((M-R)/(M+R),2);Mt.Color4[0].a=b,p.updateDirectColor4("vReflectivityColor",Mt.Color4[0]),p.updateColor4("vMetallicReflectanceFactors",this._metallicReflectanceColor,this._metallicF0Factor)}else p.updateColor4("vReflectivityColor",this._reflectivityColor,this._microSurface);p.updateColor3("vEmissiveColor",Y.EmissiveTextureEnabled?this._emissiveColor:oe.BlackReadOnly),!u.SS_REFRACTION&&this.subSurface?._linkRefractionWithTransparency?p.updateColor4("vAlbedoColor",this._albedoColor,1):p.updateColor4("vAlbedoColor",this._albedoColor,this.alpha),p.updateFloat("baseWeight",this._baseWeight),p.updateFloat("baseDiffuseRoughness",this._baseDiffuseRoughness||0),this._lightingInfos.x=this._directIntensity,this._lightingInfos.y=this._emissiveIntensity,this._lightingInfos.z=this._environmentIntensity*f.environmentIntensity,this._lightingInfos.w=this._specularIntensity,p.updateVector4("vLightingIntensity",this._lightingInfos),f.ambientColor.multiplyToRef(this._ambientColor,this._globalAmbientColor),p.updateColor3("vAmbientColor",this._globalAmbientColor),p.updateFloat2("vDebugMode",this.debugLimit,this.debugFactor)}f.texturesEnabled&&(this._albedoTexture&&Y.DiffuseTextureEnabled&&p.setTexture("albedoSampler",this._albedoTexture),this._baseWeightTexture&&Y.BaseWeightTextureEnabled&&p.setTexture("baseWeightSampler",this._baseWeightTexture),this._baseDiffuseRoughnessTexture&&Y.BaseDiffuseRoughnessTextureEnabled&&p.setTexture("baseDiffuseRoughnessSampler",this._baseDiffuseRoughnessTexture),this._ambientTexture&&Y.AmbientTextureEnabled&&p.setTexture("ambientSampler",this._ambientTexture),u.BENTNORMAL&&this._bentNormalTexture&&p.setTexture("bentNormalSampler",this._bentNormalTexture),this._opacityTexture&&Y.OpacityTextureEnabled&&p.setTexture("opacitySampler",this._opacityTexture),Lh(f,u,p,C,this.realTimeFiltering),u.ENVIRONMENTBRDF&&p.setTexture("environmentBrdfSampler",this._environmentBRDFTexture),this._emissiveTexture&&Y.EmissiveTextureEnabled&&p.setTexture("emissiveSampler",this._emissiveTexture),this._lightmapTexture&&Y.LightmapTextureEnabled&&p.setTexture("lightmapSampler",this._lightmapTexture),Y.SpecularTextureEnabled&&(this._metallicTexture?p.setTexture("reflectivitySampler",this._metallicTexture):this._reflectivityTexture&&p.setTexture("reflectivitySampler",this._reflectivityTexture),this._metallicReflectanceTexture&&p.setTexture("metallicReflectanceSampler",this._metallicReflectanceTexture),this._reflectanceTexture&&u.REFLECTANCE&&p.setTexture("reflectanceSampler",this._reflectanceTexture),this._microSurfaceTexture&&p.setTexture("microSurfaceSampler",this._microSurfaceTexture)),this._bumpTexture&&_.getCaps().standardDerivatives&&Y.BumpTextureEnabled&&!this._disableBumpMap&&p.setTexture("bumpSampler",this._bumpTexture)),this.getScene().useOrderIndependentTransparency&&this.needAlphaBlendingForMesh(o)&&this.getScene().depthPeelingRenderer.bind(d),this._eventInfo.subMesh=c,this._callbackPluginEventBindForSubMesh(this._eventInfo),Ph(this._activeEffect,this,f),this.bindEyePosition(d)}else S&&(this._needToBindSceneUbo=!0);(m||!this.isFrozen||S)&&f.lightsEnabled&&!this._disableLighting&&Fh(f,o,this._activeEffect,u,this._maxSimultaneousLights),(m||!this.isFrozen)&&((f.fogEnabled&&o.applyFog&&f.fogMode!==vl.FOGMODE_NONE||C||this.subSurface.refractionTexture||o.receiveShadows||u.PREPASS||u.CLUSTLIGHT_BATCH)&&this.bindView(d),Bh(f,o,this._activeEffect,!0),u.NUM_MORPH_INFLUENCERS&&Uh(o,this._activeEffect),u.BAKED_VERTEX_ANIMATION_TEXTURE&&o.bakedVertexAnimationManager?.bind(d,u.INSTANCES),this._imageProcessingConfiguration.bind(this._activeEffect),wh(u,this._activeEffect,f)),this._afterBind(o,this._activeEffect,c),p.update()}getAnimatables(){const r=super.getAnimatables();return this._albedoTexture&&this._albedoTexture.animations&&this._albedoTexture.animations.length>0&&r.push(this._albedoTexture),this._baseWeightTexture&&this._baseWeightTexture.animations&&this._baseWeightTexture.animations.length>0&&r.push(this._baseWeightTexture),this._baseDiffuseRoughnessTexture&&this._baseDiffuseRoughnessTexture.animations&&this._baseDiffuseRoughnessTexture.animations.length>0&&r.push(this._baseDiffuseRoughnessTexture),this._ambientTexture&&this._ambientTexture.animations&&this._ambientTexture.animations.length>0&&r.push(this._ambientTexture),this._bentNormalTexture&&this._bentNormalTexture.animations&&this._bentNormalTexture.animations.length>0&&r.push(this._bentNormalTexture),this._opacityTexture&&this._opacityTexture.animations&&this._opacityTexture.animations.length>0&&r.push(this._opacityTexture),this._reflectionTexture&&this._reflectionTexture.animations&&this._reflectionTexture.animations.length>0&&r.push(this._reflectionTexture),this._emissiveTexture&&this._emissiveTexture.animations&&this._emissiveTexture.animations.length>0&&r.push(this._emissiveTexture),this._metallicTexture&&this._metallicTexture.animations&&this._metallicTexture.animations.length>0?r.push(this._metallicTexture):this._reflectivityTexture&&this._reflectivityTexture.animations&&this._reflectivityTexture.animations.length>0&&r.push(this._reflectivityTexture),this._bumpTexture&&this._bumpTexture.animations&&this._bumpTexture.animations.length>0&&r.push(this._bumpTexture),this._lightmapTexture&&this._lightmapTexture.animations&&this._lightmapTexture.animations.length>0&&r.push(this._lightmapTexture),this._metallicReflectanceTexture&&this._metallicReflectanceTexture.animations&&this._metallicReflectanceTexture.animations.length>0&&r.push(this._metallicReflectanceTexture),this._reflectanceTexture&&this._reflectanceTexture.animations&&this._reflectanceTexture.animations.length>0&&r.push(this._reflectanceTexture),this._microSurfaceTexture&&this._microSurfaceTexture.animations&&this._microSurfaceTexture.animations.length>0&&r.push(this._microSurfaceTexture),r}_getReflectionTexture(){return this._reflectionTexture?this._reflectionTexture:this.getScene().environmentTexture}getActiveTextures(){const r=super.getActiveTextures();return this._albedoTexture&&r.push(this._albedoTexture),this._baseWeightTexture&&r.push(this._baseWeightTexture),this._baseDiffuseRoughnessTexture&&r.push(this._baseDiffuseRoughnessTexture),this._ambientTexture&&r.push(this._ambientTexture),this._bentNormalTexture&&r.push(this._bentNormalTexture),this._opacityTexture&&r.push(this._opacityTexture),this._reflectionTexture&&r.push(this._reflectionTexture),this._emissiveTexture&&r.push(this._emissiveTexture),this._reflectivityTexture&&r.push(this._reflectivityTexture),this._metallicTexture&&r.push(this._metallicTexture),this._metallicReflectanceTexture&&r.push(this._metallicReflectanceTexture),this._reflectanceTexture&&r.push(this._reflectanceTexture),this._microSurfaceTexture&&r.push(this._microSurfaceTexture),this._bumpTexture&&r.push(this._bumpTexture),this._lightmapTexture&&r.push(this._lightmapTexture),r}hasTexture(r){return!!(super.hasTexture(r)||this._albedoTexture===r||this._baseWeightTexture===r||this._baseDiffuseRoughnessTexture===r||this._ambientTexture===r||this._bentNormalTexture===r||this._opacityTexture===r||this._reflectionTexture===r||this._emissiveTexture===r||this._reflectivityTexture===r||this._metallicTexture===r||this._metallicReflectanceTexture===r||this._reflectanceTexture===r||this._microSurfaceTexture===r||this._bumpTexture===r||this._lightmapTexture===r)}setPrePassRenderer(){if(!this.subSurface?.isScatteringEnabled)return!1;const r=this.getScene().enableSubSurfaceForPrePass();return r&&(r.enabled=!0),!0}dispose(r,o){this._breakShaderLoadedCheck=!0,o&&(this._environmentBRDFTexture&&this.getScene().environmentBRDFTexture!==this._environmentBRDFTexture&&this._environmentBRDFTexture.dispose(),this._albedoTexture?.dispose(),this._baseWeightTexture?.dispose(),this._baseDiffuseRoughnessTexture?.dispose(),this._ambientTexture?.dispose(),this._bentNormalTexture?.dispose(),this._opacityTexture?.dispose(),this._reflectionTexture?.dispose(),this._emissiveTexture?.dispose(),this._metallicTexture?.dispose(),this._reflectivityTexture?.dispose(),this._bumpTexture?.dispose(),this._lightmapTexture?.dispose(),this._metallicReflectanceTexture?.dispose(),this._reflectanceTexture?.dispose(),this._microSurfaceTexture?.dispose()),this._renderTargets.dispose(),this._imageProcessingConfiguration&&this._imageProcessingObserver&&this._imageProcessingConfiguration.onUpdateParameters.remove(this._imageProcessingObserver),super.dispose(r,o)}},e=new WeakMap,(()=>{const l=typeof Symbol=="function"&&Symbol.metadata?Object.create(t[Symbol.metadata]??null):void 0;i=[z("_markAllSubMeshesAsMiscDirty")],O(a,null,i,{kind:"accessor",name:"debugMode",static:!1,private:!1,access:{has:r=>"debugMode"in r,get:r=>r.debugMode,set:(r,o)=>{r.debugMode=o}},metadata:l},s,n),l&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:l})})(),a.PBRMATERIAL_OPAQUE=de.MATERIAL_OPAQUE,a.PBRMATERIAL_ALPHATEST=de.MATERIAL_ALPHATEST,a.PBRMATERIAL_ALPHABLEND=de.MATERIAL_ALPHABLEND,a.PBRMATERIAL_ALPHATESTANDBLEND=de.MATERIAL_ALPHATESTANDBLEND,a.DEFAULT_AO_ON_ANALYTICAL_LIGHTS=0,a.LIGHTFALLOFF_PHYSICAL=0,a.LIGHTFALLOFF_GLTF=1,a.LIGHTFALLOFF_STANDARD=2,a.ForceGLSL=!1,a._ShaderLoader=new Jd(()=>[Promise.resolve().then(function(){return zm}),Promise.resolve().then(function(){return Ig})],()=>[void 0,void 0]),a})();Object.getOwnPropertyDescriptor(et.prototype,"decalMap")||Object.defineProperty(et.prototype,"decalMap",we("PBRBaseMaterial","decalMap"));let kc=(()=>{var a,e,t,i,s,n,l,r,o,c,f,u,d,_,g,E,m,S,C,p,M,R,b,D,L,H,B,F,j,ce,Ce,Le,Pe,De,Ne,be,ne,U,x,P,q,ie,ae,_e,Be,Fe,rt,at,ot,lt,ct,ft,ut,Se,y,ee,xe,Ue,ke,Rt,gt,pt,Et,Tt,At,Ct,xt,Lt;let qt=et,wt=[],jt,Zt=[],Jt=[],$t,ei=[],ti=[],ii,si=[],ni=[],ri,ai=[],oi=[],li,ci=[],fi=[],ui,hi=[],di=[],_i,mi=[],gi=[],pi,Ei=[],Ti=[],Ai,Ii=[],Si=[],vi,Ri=[],Ci=[],xi,Mi=[],bi=[],Di,Ni=[],yi=[],Oi,Li=[],fe=[],T,Q=[],Qe=[],It,ve=[],Ki=[],Qi,qi=[],ye=[],Pi,Vt=[],ji=[],Fi,Tr=[],Ar=[],Ir,Sr=[],vr=[],Rr,Cr=[],xr=[],Mr,br=[],Dr=[],Nr,yr=[],Or=[],Lr,Pr=[],Fr=[],Br,Ur=[],wr=[],Vr,kr=[],Gr=[],Hr,Xr=[],Wr=[],zr,Yr=[],Kr=[],Qr,qr=[],jr=[],Zr,Jr=[],$r=[],ea,ta=[],ia=[],sa,na=[],ra=[],aa,oa=[],la=[],ca,fa=[],ua=[],ha,da=[],_a=[],ma,ga=[],pa=[],Ea,Ta=[],Aa=[],Ia,Sa=[],va=[],Ra,Ca=[],xa=[],Ma,ba=[],Da=[],Na,ya=[],Oa=[],La,Pa=[],Fa=[],Ba,Ua=[],wa=[],Va,ka=[],Ga=[],Ha,Xa=[],Wa=[],za,Ya=[],Ka=[],Qa,qa=[],ja=[],Za,Ja=[],$a=[],eo,to,io,so=[],no=[],ro,ao=[],oo=[],lo,co=[],fo=[],uo,ho=[],_o=[],mo,go=[],po=[],Eo,To=[],Ao=[],Io,So=[],vo=[],Ro,Co=[],xo=[],Mo,bo=[],Do=[],No,yo=[],Oo=[],Lo,Po=[],Fo=[],Bo,Uo=[],wo=[],Vo,ko=[],Go=[],Ho,Xo=[],Wo=[],zo,Yo=[],Ko=[],Qo,qo=[],jo=[],Zo,Jo=[],$o=[],el,tl=[],il=[],sl,nl=[],rl=[],al,ol=[],ll=[];return a=class extends qt{get directIntensity(){return X(this,e,"f")}set directIntensity(h){W(this,e,h,"f")}get emissiveIntensity(){return X(this,t,"f")}set emissiveIntensity(h){W(this,t,h,"f")}get environmentIntensity(){return X(this,i,"f")}set environmentIntensity(h){W(this,i,h,"f")}get specularIntensity(){return X(this,s,"f")}set specularIntensity(h){W(this,s,h,"f")}get disableBumpMap(){return X(this,n,"f")}set disableBumpMap(h){W(this,n,h,"f")}get albedoTexture(){return X(this,l,"f")}set albedoTexture(h){W(this,l,h,"f")}get baseWeightTexture(){return X(this,r,"f")}set baseWeightTexture(h){W(this,r,h,"f")}get baseDiffuseRoughnessTexture(){return X(this,o,"f")}set baseDiffuseRoughnessTexture(h){W(this,o,h,"f")}get ambientTexture(){return X(this,c,"f")}set ambientTexture(h){W(this,c,h,"f")}get bentNormalTexture(){return X(this,f,"f")}set bentNormalTexture(h){W(this,f,h,"f")}get ambientTextureStrength(){return X(this,u,"f")}set ambientTextureStrength(h){W(this,u,h,"f")}get ambientTextureImpactOnAnalyticalLights(){return X(this,d,"f")}set ambientTextureImpactOnAnalyticalLights(h){W(this,d,h,"f")}get opacityTexture(){return X(this,_,"f")}set opacityTexture(h){W(this,_,h,"f")}get reflectionTexture(){return X(this,g,"f")}set reflectionTexture(h){W(this,g,h,"f")}get emissiveTexture(){return X(this,E,"f")}set emissiveTexture(h){W(this,E,h,"f")}get reflectivityTexture(){return X(this,m,"f")}set reflectivityTexture(h){W(this,m,h,"f")}get metallicTexture(){return X(this,S,"f")}set metallicTexture(h){W(this,S,h,"f")}get metallic(){return X(this,C,"f")}set metallic(h){W(this,C,h,"f")}get roughness(){return X(this,p,"f")}set roughness(h){W(this,p,h,"f")}get metallicF0Factor(){return X(this,M,"f")}set metallicF0Factor(h){W(this,M,h,"f")}get metallicReflectanceColor(){return X(this,R,"f")}set metallicReflectanceColor(h){W(this,R,h,"f")}get useOnlyMetallicFromMetallicReflectanceTexture(){return X(this,b,"f")}set useOnlyMetallicFromMetallicReflectanceTexture(h){W(this,b,h,"f")}get metallicReflectanceTexture(){return X(this,D,"f")}set metallicReflectanceTexture(h){W(this,D,h,"f")}get reflectanceTexture(){return X(this,L,"f")}set reflectanceTexture(h){W(this,L,h,"f")}get microSurfaceTexture(){return X(this,H,"f")}set microSurfaceTexture(h){W(this,H,h,"f")}get bumpTexture(){return X(this,B,"f")}set bumpTexture(h){W(this,B,h,"f")}get lightmapTexture(){return X(this,F,"f")}set lightmapTexture(h){W(this,F,h,"f")}get refractionTexture(){return this.subSurface.refractionTexture}set refractionTexture(h){this.subSurface.refractionTexture=h,h?this.subSurface.isRefractionEnabled=!0:this.subSurface.linkRefractionWithTransparency||(this.subSurface.isRefractionEnabled=!1)}get ambientColor(){return X(this,j,"f")}set ambientColor(h){W(this,j,h,"f")}get albedoColor(){return X(this,ce,"f")}set albedoColor(h){W(this,ce,h,"f")}get baseWeight(){return X(this,Ce,"f")}set baseWeight(h){W(this,Ce,h,"f")}get baseDiffuseRoughness(){return X(this,Le,"f")}set baseDiffuseRoughness(h){W(this,Le,h,"f")}get reflectivityColor(){return X(this,Pe,"f")}set reflectivityColor(h){W(this,Pe,h,"f")}get reflectionColor(){return X(this,De,"f")}set reflectionColor(h){W(this,De,h,"f")}get emissiveColor(){return X(this,Ne,"f")}set emissiveColor(h){W(this,Ne,h,"f")}get microSurface(){return X(this,be,"f")}set microSurface(h){W(this,be,h,"f")}get indexOfRefraction(){return this.subSurface.indexOfRefraction}set indexOfRefraction(h){this.subSurface.indexOfRefraction=h}get invertRefractionY(){return this.subSurface.invertRefractionY}set invertRefractionY(h){this.subSurface.invertRefractionY=h}get linkRefractionWithTransparency(){return this.subSurface.linkRefractionWithTransparency}set linkRefractionWithTransparency(h){this.subSurface.linkRefractionWithTransparency=h,h&&(this.subSurface.isRefractionEnabled=!0)}get useLightmapAsShadowmap(){return X(this,ne,"f")}set useLightmapAsShadowmap(h){W(this,ne,h,"f")}get useAlphaFromAlbedoTexture(){return X(this,U,"f")}set useAlphaFromAlbedoTexture(h){W(this,U,h,"f")}get forceAlphaTest(){return X(this,x,"f")}set forceAlphaTest(h){W(this,x,h,"f")}get alphaCutOff(){return X(this,P,"f")}set alphaCutOff(h){W(this,P,h,"f")}get useSpecularOverAlpha(){return X(this,q,"f")}set useSpecularOverAlpha(h){W(this,q,h,"f")}get useMicroSurfaceFromReflectivityMapAlpha(){return X(this,ie,"f")}set useMicroSurfaceFromReflectivityMapAlpha(h){W(this,ie,h,"f")}get useRoughnessFromMetallicTextureAlpha(){return X(this,ae,"f")}set useRoughnessFromMetallicTextureAlpha(h){W(this,ae,h,"f")}get useRoughnessFromMetallicTextureGreen(){return X(this,_e,"f")}set useRoughnessFromMetallicTextureGreen(h){W(this,_e,h,"f")}get useMetallnessFromMetallicTextureBlue(){return X(this,Be,"f")}set useMetallnessFromMetallicTextureBlue(h){W(this,Be,h,"f")}get useAmbientOcclusionFromMetallicTextureRed(){return X(this,Fe,"f")}set useAmbientOcclusionFromMetallicTextureRed(h){W(this,Fe,h,"f")}get useAmbientInGrayScale(){return X(this,rt,"f")}set useAmbientInGrayScale(h){W(this,rt,h,"f")}get useAutoMicroSurfaceFromReflectivityMap(){return X(this,at,"f")}set useAutoMicroSurfaceFromReflectivityMap(h){W(this,at,h,"f")}get usePhysicalLightFalloff(){return this._lightFalloff===et.LIGHTFALLOFF_PHYSICAL}set usePhysicalLightFalloff(h){h!==this.usePhysicalLightFalloff&&(this._markAllSubMeshesAsTexturesDirty(),h?this._lightFalloff=et.LIGHTFALLOFF_PHYSICAL:this._lightFalloff=et.LIGHTFALLOFF_STANDARD)}get useGLTFLightFalloff(){return this._lightFalloff===et.LIGHTFALLOFF_GLTF}set useGLTFLightFalloff(h){h!==this.useGLTFLightFalloff&&(this._markAllSubMeshesAsTexturesDirty(),h?this._lightFalloff=et.LIGHTFALLOFF_GLTF:this._lightFalloff=et.LIGHTFALLOFF_STANDARD)}get useRadianceOverAlpha(){return X(this,ot,"f")}set useRadianceOverAlpha(h){W(this,ot,h,"f")}get useObjectSpaceNormalMap(){return X(this,lt,"f")}set useObjectSpaceNormalMap(h){W(this,lt,h,"f")}get useParallax(){return X(this,ct,"f")}set useParallax(h){W(this,ct,h,"f")}get useParallaxOcclusion(){return X(this,ft,"f")}set useParallaxOcclusion(h){W(this,ft,h,"f")}get parallaxScaleBias(){return X(this,ut,"f")}set parallaxScaleBias(h){W(this,ut,h,"f")}get disableLighting(){return X(this,Se,"f")}set disableLighting(h){W(this,Se,h,"f")}get forceIrradianceInFragment(){return X(this,y,"f")}set forceIrradianceInFragment(h){W(this,y,h,"f")}get maxSimultaneousLights(){return X(this,ee,"f")}set maxSimultaneousLights(h){W(this,ee,h,"f")}get invertNormalMapX(){return X(this,xe,"f")}set invertNormalMapX(h){W(this,xe,h,"f")}get invertNormalMapY(){return X(this,Ue,"f")}set invertNormalMapY(h){W(this,Ue,h,"f")}get twoSidedLighting(){return X(this,ke,"f")}set twoSidedLighting(h){W(this,ke,h,"f")}get useAlphaFresnel(){return X(this,Rt,"f")}set useAlphaFresnel(h){W(this,Rt,h,"f")}get useLinearAlphaFresnel(){return X(this,gt,"f")}set useLinearAlphaFresnel(h){W(this,gt,h,"f")}get environmentBRDFTexture(){return X(this,pt,"f")}set environmentBRDFTexture(h){W(this,pt,h,"f")}get forceNormalForward(){return X(this,Et,"f")}set forceNormalForward(h){W(this,Et,h,"f")}get enableSpecularAntiAliasing(){return X(this,Tt,"f")}set enableSpecularAntiAliasing(h){W(this,Tt,h,"f")}get useHorizonOcclusion(){return X(this,At,"f")}set useHorizonOcclusion(h){W(this,At,h,"f")}get useRadianceOcclusion(){return X(this,Ct,"f")}set useRadianceOcclusion(h){W(this,Ct,h,"f")}get unlit(){return X(this,xt,"f")}set unlit(h){W(this,xt,h,"f")}get applyDecalMapAfterDetailMap(){return X(this,Lt,"f")}set applyDecalMapAfterDetailMap(h){W(this,Lt,h,"f")}constructor(h,w,tt=!1){super(h,w,tt),e.set(this,(v(this,wt),v(this,Zt,1))),t.set(this,(v(this,Jt),v(this,ei,1))),i.set(this,(v(this,ti),v(this,si,1))),s.set(this,(v(this,ni),v(this,ai,1))),n.set(this,(v(this,oi),v(this,ci,!1))),l.set(this,(v(this,fi),v(this,hi,void 0))),r.set(this,(v(this,di),v(this,mi,void 0))),o.set(this,(v(this,gi),v(this,Ei,void 0))),c.set(this,(v(this,Ti),v(this,Ii,void 0))),f.set(this,(v(this,Si),v(this,Ri,void 0))),u.set(this,(v(this,Ci),v(this,Mi,1))),d.set(this,(v(this,bi),v(this,Ni,a.DEFAULT_AO_ON_ANALYTICAL_LIGHTS))),_.set(this,(v(this,yi),v(this,Li,void 0))),g.set(this,(v(this,fe),v(this,Q,void 0))),E.set(this,(v(this,Qe),v(this,ve,void 0))),m.set(this,(v(this,Ki),v(this,qi,void 0))),S.set(this,(v(this,ye),v(this,Vt,void 0))),C.set(this,(v(this,ji),v(this,Tr,void 0))),p.set(this,(v(this,Ar),v(this,Sr,void 0))),M.set(this,(v(this,vr),v(this,Cr,1))),R.set(this,(v(this,xr),v(this,br,oe.White()))),b.set(this,(v(this,Dr),v(this,yr,!1))),D.set(this,(v(this,Or),v(this,Pr,void 0))),L.set(this,(v(this,Fr),v(this,Ur,void 0))),H.set(this,(v(this,wr),v(this,kr,void 0))),B.set(this,(v(this,Gr),v(this,Xr,void 0))),F.set(this,(v(this,Wr),v(this,Yr,void 0))),j.set(this,(v(this,Kr),v(this,qr,new oe(0,0,0)))),ce.set(this,(v(this,jr),v(this,Jr,new oe(1,1,1)))),Ce.set(this,(v(this,$r),v(this,ta,1))),Le.set(this,(v(this,ia),v(this,na,void 0))),Pe.set(this,(v(this,ra),v(this,oa,new oe(1,1,1)))),De.set(this,(v(this,la),v(this,fa,new oe(1,1,1)))),Ne.set(this,(v(this,ua),v(this,da,new oe(0,0,0)))),be.set(this,(v(this,_a),v(this,ga,1))),ne.set(this,(v(this,pa),v(this,Ta,!1))),U.set(this,(v(this,Aa),v(this,Sa,!1))),x.set(this,(v(this,va),v(this,Ca,!1))),P.set(this,(v(this,xa),v(this,ba,.4))),q.set(this,(v(this,Da),v(this,ya,!0))),ie.set(this,(v(this,Oa),v(this,Pa,!1))),ae.set(this,(v(this,Fa),v(this,Ua,!0))),_e.set(this,(v(this,wa),v(this,ka,!1))),Be.set(this,(v(this,Ga),v(this,Xa,!1))),Fe.set(this,(v(this,Wa),v(this,Ya,!1))),rt.set(this,(v(this,Ka),v(this,qa,!1))),at.set(this,(v(this,ja),v(this,Ja,!1))),ot.set(this,(v(this,$a),v(this,so,!0))),lt.set(this,(v(this,no),v(this,ao,!1))),ct.set(this,(v(this,oo),v(this,co,!1))),ft.set(this,(v(this,fo),v(this,ho,!1))),ut.set(this,(v(this,_o),v(this,go,.05))),Se.set(this,(v(this,po),v(this,To,!1))),y.set(this,(v(this,Ao),v(this,So,!1))),ee.set(this,(v(this,vo),v(this,Co,4))),xe.set(this,(v(this,xo),v(this,bo,!1))),Ue.set(this,(v(this,Do),v(this,yo,!1))),ke.set(this,(v(this,Oo),v(this,Po,!1))),Rt.set(this,(v(this,Fo),v(this,Uo,!1))),gt.set(this,(v(this,wo),v(this,ko,!1))),pt.set(this,(v(this,Go),v(this,Xo,null))),Et.set(this,(v(this,Wo),v(this,Yo,!1))),Tt.set(this,(v(this,Ko),v(this,qo,!1))),At.set(this,(v(this,jo),v(this,Jo,!0))),Ct.set(this,(v(this,$o),v(this,tl,!0))),xt.set(this,(v(this,il),v(this,nl,!1))),Lt.set(this,(v(this,rl),v(this,ol,!1))),v(this,ll),this._environmentBRDFTexture=Oc(this.getScene())}getClassName(){return"PBRMaterial"}clone(h,w=!0,tt=""){const qe=Ze.Clone(()=>new a(h,this.getScene()),this,{cloneTexturesOnlyOnce:w});return qe.id=h,qe.name=h,this.stencil.copyTo(qe.stencil),this._clonePlugins(qe,tt),qe}serialize(){const h=super.serialize();return h.customType="BABYLON.PBRMaterial",h}static Parse(h,w,tt){const qe=Ze.Parse(()=>new a(h.name,w),h,w,tt);return h.stencil&&qe.stencil.parse(h.stencil,w,tt),de._ParsePlugins(h,qe,w,tt),h.clearCoat&&qe.clearCoat.parse(h.clearCoat,w,tt),h.anisotropy&&qe.anisotropy.parse(h.anisotropy,w,tt),h.brdf&&qe.brdf.parse(h.brdf,w,tt),h.sheen&&qe.sheen.parse(h.sheen,w,tt),h.subSurface&&qe.subSurface.parse(h.subSurface,w,tt),h.iridescence&&qe.iridescence.parse(h.iridescence,w,tt),qe}},e=new WeakMap,t=new WeakMap,i=new WeakMap,s=new WeakMap,n=new WeakMap,l=new WeakMap,r=new WeakMap,o=new WeakMap,c=new WeakMap,f=new WeakMap,u=new WeakMap,d=new WeakMap,_=new WeakMap,g=new WeakMap,E=new WeakMap,m=new WeakMap,S=new WeakMap,C=new WeakMap,p=new WeakMap,M=new WeakMap,R=new WeakMap,b=new WeakMap,D=new WeakMap,L=new WeakMap,H=new WeakMap,B=new WeakMap,F=new WeakMap,j=new WeakMap,ce=new WeakMap,Ce=new WeakMap,Le=new WeakMap,Pe=new WeakMap,De=new WeakMap,Ne=new WeakMap,be=new WeakMap,ne=new WeakMap,U=new WeakMap,x=new WeakMap,P=new WeakMap,q=new WeakMap,ie=new WeakMap,ae=new WeakMap,_e=new WeakMap,Be=new WeakMap,Fe=new WeakMap,rt=new WeakMap,at=new WeakMap,ot=new WeakMap,lt=new WeakMap,ct=new WeakMap,ft=new WeakMap,ut=new WeakMap,Se=new WeakMap,y=new WeakMap,ee=new WeakMap,xe=new WeakMap,Ue=new WeakMap,ke=new WeakMap,Rt=new WeakMap,gt=new WeakMap,pt=new WeakMap,Et=new WeakMap,Tt=new WeakMap,At=new WeakMap,Ct=new WeakMap,xt=new WeakMap,Lt=new WeakMap,(()=>{const Z=typeof Symbol=="function"&&Symbol.metadata?Object.create(qt[Symbol.metadata]??null):void 0;jt=[k(),z("_markAllSubMeshesAsTexturesDirty")],$t=[k(),z("_markAllSubMeshesAsTexturesDirty")],ii=[k(),z("_markAllSubMeshesAsTexturesDirty")],ri=[k(),z("_markAllSubMeshesAsTexturesDirty")],li=[k(),z("_markAllSubMeshesAsTexturesDirty")],ui=[Te(),z("_markAllSubMeshesAsTexturesDirty")],_i=[Te(),z("_markAllSubMeshesAsTexturesDirty")],pi=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Ai=[Te(),z("_markAllSubMeshesAsTexturesDirty")],vi=[Te(),z("_markAllSubMeshesAsTexturesDirty")],xi=[k(),z("_markAllSubMeshesAsTexturesDirty")],Di=[k(),z("_markAllSubMeshesAsTexturesDirty")],Oi=[Te(),z("_markAllSubMeshesAsTexturesAndMiscDirty")],T=[Te(),z("_markAllSubMeshesAsTexturesDirty")],It=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Qi=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Pi=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Fi=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ir=[k(),z("_markAllSubMeshesAsTexturesDirty")],Rr=[k(),z("_markAllSubMeshesAsTexturesDirty")],Mr=[it(),z("_markAllSubMeshesAsTexturesDirty")],Nr=[k(),z("_markAllSubMeshesAsTexturesDirty")],Lr=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Br=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Vr=[Te(),z("_markAllSubMeshesAsTexturesDirty")],Hr=[Te(),z("_markAllSubMeshesAsTexturesDirty")],zr=[Te(),z("_markAllSubMeshesAsTexturesDirty",null)],Qr=[it("ambient"),z("_markAllSubMeshesAsTexturesDirty")],Zr=[it("albedo"),z("_markAllSubMeshesAsTexturesDirty")],ea=[k("baseWeight"),z("_markAllSubMeshesAsTexturesDirty")],sa=[k("baseDiffuseRoughness"),z("_markAllSubMeshesAsTexturesDirty")],aa=[it("reflectivity"),z("_markAllSubMeshesAsTexturesDirty")],ca=[it("reflection"),z("_markAllSubMeshesAsTexturesDirty")],ha=[it("emissive"),z("_markAllSubMeshesAsTexturesDirty")],ma=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ea=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ia=[k(),z("_markAllSubMeshesAsTexturesAndMiscDirty")],Ra=[k(),z("_markAllSubMeshesAsTexturesAndMiscDirty")],Ma=[k(),z("_markAllSubMeshesAsTexturesAndMiscDirty")],Na=[k(),z("_markAllSubMeshesAsTexturesDirty")],La=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ba=[k(),z("_markAllSubMeshesAsTexturesDirty")],Va=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ha=[k(),z("_markAllSubMeshesAsTexturesDirty")],za=[k(),z("_markAllSubMeshesAsTexturesDirty")],Qa=[k(),z("_markAllSubMeshesAsTexturesDirty")],Za=[k(),z("_markAllSubMeshesAsTexturesDirty")],eo=[k()],to=[k()],io=[k(),z("_markAllSubMeshesAsTexturesDirty")],ro=[k(),z("_markAllSubMeshesAsTexturesDirty")],lo=[k(),z("_markAllSubMeshesAsTexturesDirty")],uo=[k(),z("_markAllSubMeshesAsTexturesDirty")],mo=[k(),z("_markAllSubMeshesAsTexturesDirty")],Eo=[k(),z("_markAllSubMeshesAsLightsDirty")],Io=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ro=[k(),z("_markAllSubMeshesAsLightsDirty")],Mo=[k(),z("_markAllSubMeshesAsTexturesDirty")],No=[k(),z("_markAllSubMeshesAsTexturesDirty")],Lo=[k(),z("_markAllSubMeshesAsTexturesDirty")],Bo=[k(),z("_markAllSubMeshesAsTexturesDirty")],Vo=[k(),z("_markAllSubMeshesAsTexturesDirty")],Ho=[z("_markAllSubMeshesAsTexturesDirty")],zo=[k(),z("_markAllSubMeshesAsTexturesDirty")],Qo=[k(),z("_markAllSubMeshesAsTexturesDirty")],Zo=[k(),z("_markAllSubMeshesAsTexturesDirty")],el=[k(),z("_markAllSubMeshesAsTexturesDirty")],sl=[k(),z("_markAllSubMeshesAsTexturesAndMiscDirty")],al=[k(),z("_markAllSubMeshesAsMiscDirty")],O(a,null,jt,{kind:"accessor",name:"directIntensity",static:!1,private:!1,access:{has:h=>"directIntensity"in h,get:h=>h.directIntensity,set:(h,w)=>{h.directIntensity=w}},metadata:Z},Zt,Jt),O(a,null,$t,{kind:"accessor",name:"emissiveIntensity",static:!1,private:!1,access:{has:h=>"emissiveIntensity"in h,get:h=>h.emissiveIntensity,set:(h,w)=>{h.emissiveIntensity=w}},metadata:Z},ei,ti),O(a,null,ii,{kind:"accessor",name:"environmentIntensity",static:!1,private:!1,access:{has:h=>"environmentIntensity"in h,get:h=>h.environmentIntensity,set:(h,w)=>{h.environmentIntensity=w}},metadata:Z},si,ni),O(a,null,ri,{kind:"accessor",name:"specularIntensity",static:!1,private:!1,access:{has:h=>"specularIntensity"in h,get:h=>h.specularIntensity,set:(h,w)=>{h.specularIntensity=w}},metadata:Z},ai,oi),O(a,null,li,{kind:"accessor",name:"disableBumpMap",static:!1,private:!1,access:{has:h=>"disableBumpMap"in h,get:h=>h.disableBumpMap,set:(h,w)=>{h.disableBumpMap=w}},metadata:Z},ci,fi),O(a,null,ui,{kind:"accessor",name:"albedoTexture",static:!1,private:!1,access:{has:h=>"albedoTexture"in h,get:h=>h.albedoTexture,set:(h,w)=>{h.albedoTexture=w}},metadata:Z},hi,di),O(a,null,_i,{kind:"accessor",name:"baseWeightTexture",static:!1,private:!1,access:{has:h=>"baseWeightTexture"in h,get:h=>h.baseWeightTexture,set:(h,w)=>{h.baseWeightTexture=w}},metadata:Z},mi,gi),O(a,null,pi,{kind:"accessor",name:"baseDiffuseRoughnessTexture",static:!1,private:!1,access:{has:h=>"baseDiffuseRoughnessTexture"in h,get:h=>h.baseDiffuseRoughnessTexture,set:(h,w)=>{h.baseDiffuseRoughnessTexture=w}},metadata:Z},Ei,Ti),O(a,null,Ai,{kind:"accessor",name:"ambientTexture",static:!1,private:!1,access:{has:h=>"ambientTexture"in h,get:h=>h.ambientTexture,set:(h,w)=>{h.ambientTexture=w}},metadata:Z},Ii,Si),O(a,null,vi,{kind:"accessor",name:"bentNormalTexture",static:!1,private:!1,access:{has:h=>"bentNormalTexture"in h,get:h=>h.bentNormalTexture,set:(h,w)=>{h.bentNormalTexture=w}},metadata:Z},Ri,Ci),O(a,null,xi,{kind:"accessor",name:"ambientTextureStrength",static:!1,private:!1,access:{has:h=>"ambientTextureStrength"in h,get:h=>h.ambientTextureStrength,set:(h,w)=>{h.ambientTextureStrength=w}},metadata:Z},Mi,bi),O(a,null,Di,{kind:"accessor",name:"ambientTextureImpactOnAnalyticalLights",static:!1,private:!1,access:{has:h=>"ambientTextureImpactOnAnalyticalLights"in h,get:h=>h.ambientTextureImpactOnAnalyticalLights,set:(h,w)=>{h.ambientTextureImpactOnAnalyticalLights=w}},metadata:Z},Ni,yi),O(a,null,Oi,{kind:"accessor",name:"opacityTexture",static:!1,private:!1,access:{has:h=>"opacityTexture"in h,get:h=>h.opacityTexture,set:(h,w)=>{h.opacityTexture=w}},metadata:Z},Li,fe),O(a,null,T,{kind:"accessor",name:"reflectionTexture",static:!1,private:!1,access:{has:h=>"reflectionTexture"in h,get:h=>h.reflectionTexture,set:(h,w)=>{h.reflectionTexture=w}},metadata:Z},Q,Qe),O(a,null,It,{kind:"accessor",name:"emissiveTexture",static:!1,private:!1,access:{has:h=>"emissiveTexture"in h,get:h=>h.emissiveTexture,set:(h,w)=>{h.emissiveTexture=w}},metadata:Z},ve,Ki),O(a,null,Qi,{kind:"accessor",name:"reflectivityTexture",static:!1,private:!1,access:{has:h=>"reflectivityTexture"in h,get:h=>h.reflectivityTexture,set:(h,w)=>{h.reflectivityTexture=w}},metadata:Z},qi,ye),O(a,null,Pi,{kind:"accessor",name:"metallicTexture",static:!1,private:!1,access:{has:h=>"metallicTexture"in h,get:h=>h.metallicTexture,set:(h,w)=>{h.metallicTexture=w}},metadata:Z},Vt,ji),O(a,null,Fi,{kind:"accessor",name:"metallic",static:!1,private:!1,access:{has:h=>"metallic"in h,get:h=>h.metallic,set:(h,w)=>{h.metallic=w}},metadata:Z},Tr,Ar),O(a,null,Ir,{kind:"accessor",name:"roughness",static:!1,private:!1,access:{has:h=>"roughness"in h,get:h=>h.roughness,set:(h,w)=>{h.roughness=w}},metadata:Z},Sr,vr),O(a,null,Rr,{kind:"accessor",name:"metallicF0Factor",static:!1,private:!1,access:{has:h=>"metallicF0Factor"in h,get:h=>h.metallicF0Factor,set:(h,w)=>{h.metallicF0Factor=w}},metadata:Z},Cr,xr),O(a,null,Mr,{kind:"accessor",name:"metallicReflectanceColor",static:!1,private:!1,access:{has:h=>"metallicReflectanceColor"in h,get:h=>h.metallicReflectanceColor,set:(h,w)=>{h.metallicReflectanceColor=w}},metadata:Z},br,Dr),O(a,null,Nr,{kind:"accessor",name:"useOnlyMetallicFromMetallicReflectanceTexture",static:!1,private:!1,access:{has:h=>"useOnlyMetallicFromMetallicReflectanceTexture"in h,get:h=>h.useOnlyMetallicFromMetallicReflectanceTexture,set:(h,w)=>{h.useOnlyMetallicFromMetallicReflectanceTexture=w}},metadata:Z},yr,Or),O(a,null,Lr,{kind:"accessor",name:"metallicReflectanceTexture",static:!1,private:!1,access:{has:h=>"metallicReflectanceTexture"in h,get:h=>h.metallicReflectanceTexture,set:(h,w)=>{h.metallicReflectanceTexture=w}},metadata:Z},Pr,Fr),O(a,null,Br,{kind:"accessor",name:"reflectanceTexture",static:!1,private:!1,access:{has:h=>"reflectanceTexture"in h,get:h=>h.reflectanceTexture,set:(h,w)=>{h.reflectanceTexture=w}},metadata:Z},Ur,wr),O(a,null,Vr,{kind:"accessor",name:"microSurfaceTexture",static:!1,private:!1,access:{has:h=>"microSurfaceTexture"in h,get:h=>h.microSurfaceTexture,set:(h,w)=>{h.microSurfaceTexture=w}},metadata:Z},kr,Gr),O(a,null,Hr,{kind:"accessor",name:"bumpTexture",static:!1,private:!1,access:{has:h=>"bumpTexture"in h,get:h=>h.bumpTexture,set:(h,w)=>{h.bumpTexture=w}},metadata:Z},Xr,Wr),O(a,null,zr,{kind:"accessor",name:"lightmapTexture",static:!1,private:!1,access:{has:h=>"lightmapTexture"in h,get:h=>h.lightmapTexture,set:(h,w)=>{h.lightmapTexture=w}},metadata:Z},Yr,Kr),O(a,null,Qr,{kind:"accessor",name:"ambientColor",static:!1,private:!1,access:{has:h=>"ambientColor"in h,get:h=>h.ambientColor,set:(h,w)=>{h.ambientColor=w}},metadata:Z},qr,jr),O(a,null,Zr,{kind:"accessor",name:"albedoColor",static:!1,private:!1,access:{has:h=>"albedoColor"in h,get:h=>h.albedoColor,set:(h,w)=>{h.albedoColor=w}},metadata:Z},Jr,$r),O(a,null,ea,{kind:"accessor",name:"baseWeight",static:!1,private:!1,access:{has:h=>"baseWeight"in h,get:h=>h.baseWeight,set:(h,w)=>{h.baseWeight=w}},metadata:Z},ta,ia),O(a,null,sa,{kind:"accessor",name:"baseDiffuseRoughness",static:!1,private:!1,access:{has:h=>"baseDiffuseRoughness"in h,get:h=>h.baseDiffuseRoughness,set:(h,w)=>{h.baseDiffuseRoughness=w}},metadata:Z},na,ra),O(a,null,aa,{kind:"accessor",name:"reflectivityColor",static:!1,private:!1,access:{has:h=>"reflectivityColor"in h,get:h=>h.reflectivityColor,set:(h,w)=>{h.reflectivityColor=w}},metadata:Z},oa,la),O(a,null,ca,{kind:"accessor",name:"reflectionColor",static:!1,private:!1,access:{has:h=>"reflectionColor"in h,get:h=>h.reflectionColor,set:(h,w)=>{h.reflectionColor=w}},metadata:Z},fa,ua),O(a,null,ha,{kind:"accessor",name:"emissiveColor",static:!1,private:!1,access:{has:h=>"emissiveColor"in h,get:h=>h.emissiveColor,set:(h,w)=>{h.emissiveColor=w}},metadata:Z},da,_a),O(a,null,ma,{kind:"accessor",name:"microSurface",static:!1,private:!1,access:{has:h=>"microSurface"in h,get:h=>h.microSurface,set:(h,w)=>{h.microSurface=w}},metadata:Z},ga,pa),O(a,null,Ea,{kind:"accessor",name:"useLightmapAsShadowmap",static:!1,private:!1,access:{has:h=>"useLightmapAsShadowmap"in h,get:h=>h.useLightmapAsShadowmap,set:(h,w)=>{h.useLightmapAsShadowmap=w}},metadata:Z},Ta,Aa),O(a,null,Ia,{kind:"accessor",name:"useAlphaFromAlbedoTexture",static:!1,private:!1,access:{has:h=>"useAlphaFromAlbedoTexture"in h,get:h=>h.useAlphaFromAlbedoTexture,set:(h,w)=>{h.useAlphaFromAlbedoTexture=w}},metadata:Z},Sa,va),O(a,null,Ra,{kind:"accessor",name:"forceAlphaTest",static:!1,private:!1,access:{has:h=>"forceAlphaTest"in h,get:h=>h.forceAlphaTest,set:(h,w)=>{h.forceAlphaTest=w}},metadata:Z},Ca,xa),O(a,null,Ma,{kind:"accessor",name:"alphaCutOff",static:!1,private:!1,access:{has:h=>"alphaCutOff"in h,get:h=>h.alphaCutOff,set:(h,w)=>{h.alphaCutOff=w}},metadata:Z},ba,Da),O(a,null,Na,{kind:"accessor",name:"useSpecularOverAlpha",static:!1,private:!1,access:{has:h=>"useSpecularOverAlpha"in h,get:h=>h.useSpecularOverAlpha,set:(h,w)=>{h.useSpecularOverAlpha=w}},metadata:Z},ya,Oa),O(a,null,La,{kind:"accessor",name:"useMicroSurfaceFromReflectivityMapAlpha",static:!1,private:!1,access:{has:h=>"useMicroSurfaceFromReflectivityMapAlpha"in h,get:h=>h.useMicroSurfaceFromReflectivityMapAlpha,set:(h,w)=>{h.useMicroSurfaceFromReflectivityMapAlpha=w}},metadata:Z},Pa,Fa),O(a,null,Ba,{kind:"accessor",name:"useRoughnessFromMetallicTextureAlpha",static:!1,private:!1,access:{has:h=>"useRoughnessFromMetallicTextureAlpha"in h,get:h=>h.useRoughnessFromMetallicTextureAlpha,set:(h,w)=>{h.useRoughnessFromMetallicTextureAlpha=w}},metadata:Z},Ua,wa),O(a,null,Va,{kind:"accessor",name:"useRoughnessFromMetallicTextureGreen",static:!1,private:!1,access:{has:h=>"useRoughnessFromMetallicTextureGreen"in h,get:h=>h.useRoughnessFromMetallicTextureGreen,set:(h,w)=>{h.useRoughnessFromMetallicTextureGreen=w}},metadata:Z},ka,Ga),O(a,null,Ha,{kind:"accessor",name:"useMetallnessFromMetallicTextureBlue",static:!1,private:!1,access:{has:h=>"useMetallnessFromMetallicTextureBlue"in h,get:h=>h.useMetallnessFromMetallicTextureBlue,set:(h,w)=>{h.useMetallnessFromMetallicTextureBlue=w}},metadata:Z},Xa,Wa),O(a,null,za,{kind:"accessor",name:"useAmbientOcclusionFromMetallicTextureRed",static:!1,private:!1,access:{has:h=>"useAmbientOcclusionFromMetallicTextureRed"in h,get:h=>h.useAmbientOcclusionFromMetallicTextureRed,set:(h,w)=>{h.useAmbientOcclusionFromMetallicTextureRed=w}},metadata:Z},Ya,Ka),O(a,null,Qa,{kind:"accessor",name:"useAmbientInGrayScale",static:!1,private:!1,access:{has:h=>"useAmbientInGrayScale"in h,get:h=>h.useAmbientInGrayScale,set:(h,w)=>{h.useAmbientInGrayScale=w}},metadata:Z},qa,ja),O(a,null,Za,{kind:"accessor",name:"useAutoMicroSurfaceFromReflectivityMap",static:!1,private:!1,access:{has:h=>"useAutoMicroSurfaceFromReflectivityMap"in h,get:h=>h.useAutoMicroSurfaceFromReflectivityMap,set:(h,w)=>{h.useAutoMicroSurfaceFromReflectivityMap=w}},metadata:Z},Ja,$a),O(a,null,eo,{kind:"getter",name:"usePhysicalLightFalloff",static:!1,private:!1,access:{has:h=>"usePhysicalLightFalloff"in h,get:h=>h.usePhysicalLightFalloff},metadata:Z},null,wt),O(a,null,to,{kind:"getter",name:"useGLTFLightFalloff",static:!1,private:!1,access:{has:h=>"useGLTFLightFalloff"in h,get:h=>h.useGLTFLightFalloff},metadata:Z},null,wt),O(a,null,io,{kind:"accessor",name:"useRadianceOverAlpha",static:!1,private:!1,access:{has:h=>"useRadianceOverAlpha"in h,get:h=>h.useRadianceOverAlpha,set:(h,w)=>{h.useRadianceOverAlpha=w}},metadata:Z},so,no),O(a,null,ro,{kind:"accessor",name:"useObjectSpaceNormalMap",static:!1,private:!1,access:{has:h=>"useObjectSpaceNormalMap"in h,get:h=>h.useObjectSpaceNormalMap,set:(h,w)=>{h.useObjectSpaceNormalMap=w}},metadata:Z},ao,oo),O(a,null,lo,{kind:"accessor",name:"useParallax",static:!1,private:!1,access:{has:h=>"useParallax"in h,get:h=>h.useParallax,set:(h,w)=>{h.useParallax=w}},metadata:Z},co,fo),O(a,null,uo,{kind:"accessor",name:"useParallaxOcclusion",static:!1,private:!1,access:{has:h=>"useParallaxOcclusion"in h,get:h=>h.useParallaxOcclusion,set:(h,w)=>{h.useParallaxOcclusion=w}},metadata:Z},ho,_o),O(a,null,mo,{kind:"accessor",name:"parallaxScaleBias",static:!1,private:!1,access:{has:h=>"parallaxScaleBias"in h,get:h=>h.parallaxScaleBias,set:(h,w)=>{h.parallaxScaleBias=w}},metadata:Z},go,po),O(a,null,Eo,{kind:"accessor",name:"disableLighting",static:!1,private:!1,access:{has:h=>"disableLighting"in h,get:h=>h.disableLighting,set:(h,w)=>{h.disableLighting=w}},metadata:Z},To,Ao),O(a,null,Io,{kind:"accessor",name:"forceIrradianceInFragment",static:!1,private:!1,access:{has:h=>"forceIrradianceInFragment"in h,get:h=>h.forceIrradianceInFragment,set:(h,w)=>{h.forceIrradianceInFragment=w}},metadata:Z},So,vo),O(a,null,Ro,{kind:"accessor",name:"maxSimultaneousLights",static:!1,private:!1,access:{has:h=>"maxSimultaneousLights"in h,get:h=>h.maxSimultaneousLights,set:(h,w)=>{h.maxSimultaneousLights=w}},metadata:Z},Co,xo),O(a,null,Mo,{kind:"accessor",name:"invertNormalMapX",static:!1,private:!1,access:{has:h=>"invertNormalMapX"in h,get:h=>h.invertNormalMapX,set:(h,w)=>{h.invertNormalMapX=w}},metadata:Z},bo,Do),O(a,null,No,{kind:"accessor",name:"invertNormalMapY",static:!1,private:!1,access:{has:h=>"invertNormalMapY"in h,get:h=>h.invertNormalMapY,set:(h,w)=>{h.invertNormalMapY=w}},metadata:Z},yo,Oo),O(a,null,Lo,{kind:"accessor",name:"twoSidedLighting",static:!1,private:!1,access:{has:h=>"twoSidedLighting"in h,get:h=>h.twoSidedLighting,set:(h,w)=>{h.twoSidedLighting=w}},metadata:Z},Po,Fo),O(a,null,Bo,{kind:"accessor",name:"useAlphaFresnel",static:!1,private:!1,access:{has:h=>"useAlphaFresnel"in h,get:h=>h.useAlphaFresnel,set:(h,w)=>{h.useAlphaFresnel=w}},metadata:Z},Uo,wo),O(a,null,Vo,{kind:"accessor",name:"useLinearAlphaFresnel",static:!1,private:!1,access:{has:h=>"useLinearAlphaFresnel"in h,get:h=>h.useLinearAlphaFresnel,set:(h,w)=>{h.useLinearAlphaFresnel=w}},metadata:Z},ko,Go),O(a,null,Ho,{kind:"accessor",name:"environmentBRDFTexture",static:!1,private:!1,access:{has:h=>"environmentBRDFTexture"in h,get:h=>h.environmentBRDFTexture,set:(h,w)=>{h.environmentBRDFTexture=w}},metadata:Z},Xo,Wo),O(a,null,zo,{kind:"accessor",name:"forceNormalForward",static:!1,private:!1,access:{has:h=>"forceNormalForward"in h,get:h=>h.forceNormalForward,set:(h,w)=>{h.forceNormalForward=w}},metadata:Z},Yo,Ko),O(a,null,Qo,{kind:"accessor",name:"enableSpecularAntiAliasing",static:!1,private:!1,access:{has:h=>"enableSpecularAntiAliasing"in h,get:h=>h.enableSpecularAntiAliasing,set:(h,w)=>{h.enableSpecularAntiAliasing=w}},metadata:Z},qo,jo),O(a,null,Zo,{kind:"accessor",name:"useHorizonOcclusion",static:!1,private:!1,access:{has:h=>"useHorizonOcclusion"in h,get:h=>h.useHorizonOcclusion,set:(h,w)=>{h.useHorizonOcclusion=w}},metadata:Z},Jo,$o),O(a,null,el,{kind:"accessor",name:"useRadianceOcclusion",static:!1,private:!1,access:{has:h=>"useRadianceOcclusion"in h,get:h=>h.useRadianceOcclusion,set:(h,w)=>{h.useRadianceOcclusion=w}},metadata:Z},tl,il),O(a,null,sl,{kind:"accessor",name:"unlit",static:!1,private:!1,access:{has:h=>"unlit"in h,get:h=>h.unlit,set:(h,w)=>{h.unlit=w}},metadata:Z},nl,rl),O(a,null,al,{kind:"accessor",name:"applyDecalMapAfterDetailMap",static:!1,private:!1,access:{has:h=>"applyDecalMapAfterDetailMap"in h,get:h=>h.applyDecalMapAfterDetailMap,set:(h,w)=>{h.applyDecalMapAfterDetailMap=w}},metadata:Z},ol,ll),Z&&Object.defineProperty(a,Symbol.metadata,{enumerable:!0,configurable:!0,writable:!0,value:Z})})(),a.PBRMATERIAL_OPAQUE=et.PBRMATERIAL_OPAQUE,a.PBRMATERIAL_ALPHATEST=et.PBRMATERIAL_ALPHATEST,a.PBRMATERIAL_ALPHABLEND=et.PBRMATERIAL_ALPHABLEND,a.PBRMATERIAL_ALPHATESTANDBLEND=et.PBRMATERIAL_ALPHATESTANDBLEND,a.DEFAULT_AO_ON_ANALYTICAL_LIGHTS=et.DEFAULT_AO_ON_ANALYTICAL_LIGHTS,a})(),Gc=!1;function Hc(){Gc||(Gc=!0,kh(),pl("BABYLON.PBRMaterial",kc))}function y_(){Hc()}var O_=Object.freeze({__proto__:null,PBRMaterial:kc,RegisterPBRMaterial:y_,RegisterPbrMaterial:Hc});function L_(a){const e=a.getEngine().getCaps();return e.textureFloatRender&&e.textureFloatLinearFiltering?{textureType:I.TEXTURETYPE_FLOAT}:e.textureHalfFloatRender&&e.textureHalfFloatLinearFiltering?{textureType:I.TEXTURETYPE_HALF_FLOAT}:{textureType:I.TEXTURETYPE_UNSIGNED_BYTE}}class P_{constructor(e){this._specWorkflow=!1,this._volumetricScatterStrengthFactor=null,this._volumetricScatterStrengthTexture=null,this._thinWalledScatterStrengthFactor=null,this._thinWalledScatterStrengthTexture=null,this._transmissionScatterTexture=null,this._subsurfaceColorTexture=null,this._material=e,this._material.enableSpecularAntiAliasing=!0}get material(){return this._material}async finalizeAsync(e){const t=this._thinWalledScatterStrengthFactor,i=this._thinWalledScatterStrengthTexture;if(this._thinWalledScatterStrengthFactor=null,this._thinWalledScatterStrengthTexture=null,t!==null&&(t>0||i)){if(await this._applyThinWalledScatterAsync(e,t,i),e._disposed)return}else this._disposeTextureIfUnused(e,i);const s=this._volumetricScatterStrengthTexture,n=this._transmissionScatterTexture,l=this._subsurfaceColorTexture,r=this._volumetricScatterStrengthFactor;this._volumetricScatterStrengthFactor=null,this._volumetricScatterStrengthTexture=null,this._transmissionScatterTexture=null,this._subsurfaceColorTexture=null;const o=r!==null&&this.transmissionWeight>0,c=(o?n:null)??l,f=this._material.subSurface;if(!(o&&(await this._applyVolumetricScatterAsync(e,r,s),e._disposed))){if(c&&f.translucencyColorTexture!==c){const u=f.translucencyColorTexture;f.translucencyColorTexture=c,this._disposeTextureIfUnused(e,u)}for(const u of[s,n,l])u!==c&&this._disposeTextureIfUnused(e,u)}}async _applyVolumetricScatterAsync(e,t,i){const s=this._material.subSurface,n=this._material.getScene(),l=this._material.name,r=this.transmissionWeight,o=s.refractionIntensityTexture,c=s.translucencyIntensityTexture,f=this.subsurfaceWeight,u=f>0?c:null;let d;if(o){if(d=await u_(`${l}_scatterTransmission`,Gi(o,new Oe(r,r,r,0),mt.R),n,!0,Bt.Linear,void 0,L_(n)),e._disposed){d.dispose?.();return}}else d=a_(new Oe(r,r,r,r));const _=await f_(`${l}_scatterTranslucency`,Gi(u,new Oe(f,f,f,f),mt.A),Gi(i,new Oe(t,t,t,t),mt.A),d,n);if(e._disposed){_.dispose?.();return}if(_.texture)s.isTranslucencyEnabled=!0,s.translucencyIntensity=1,s.translucencyIntensityTexture=_.texture,s.useGltfStyleTextures=!0;else{const g=_.factor?.a??0;s.isTranslucencyEnabled=g>0,s.translucencyIntensity=g,s.translucencyIntensityTexture=null}this._disposeTextureIfUnused(e,c)}async _applyThinWalledScatterAsync(e,t,i){const s=this._material.subSurface,n=this.transmissionWeight;if(n<=0){this._disposeTextureIfUnused(e,i);return}const l=s.refractionIntensityTexture,r=this._material.getScene(),o=this._material.name,c=await h_(o,Gi(l,new Oe(n,n,n,n),mt.R),Gi(i,new Oe(t,t,t,t),mt.A),r);if(e._disposed){c.transmission.dispose?.(),c.subsurface.dispose?.();return}if(c.transmission.texture?(this.transmissionWeight=1,s.refractionIntensityTexture=c.transmission.texture,s.useGltfStyleTextures=!0,this._disposeTextureIfUnused(e,l)):this.transmissionWeight=c.transmission.factor?.r??0,c.subsurface.texture){const f=s.translucencyIntensityTexture;this.subsurfaceWeight=1,s.translucencyIntensityTexture=c.subsurface.texture,s.useGltfStyleTextures=!0,this._disposeTextureIfUnused(e,f)}else this.subsurfaceWeight=c.subsurface.factor?.r??0;this._disposeTextureIfUnused(e,i)}_disposeTextureIfUnused(e,t){t&&!e._isTextureUsedByMaterials(t)&&t.dispose()}get isUnlit(){return this._material.unlit}set isUnlit(e){this._material.unlit=e}set backFaceCulling(e){this._material.backFaceCulling=e}get backFaceCulling(){return this._material.backFaceCulling}set twoSidedLighting(e){this._material.twoSidedLighting=e}get twoSidedLighting(){return this._material.twoSidedLighting}set alphaCutOff(e){this._material.alphaCutOff=e}get alphaCutOff(){return this._material.alphaCutOff}set useAlphaFromBaseColorTexture(e){this._material.useAlphaFromAlbedoTexture=e}get useAlphaFromBaseColorTexture(){return this._material.useAlphaFromAlbedoTexture}get transparencyAsAlphaCoverage(){return this._material.useRadianceOverAlpha||this._material.useSpecularOverAlpha}set transparencyAsAlphaCoverage(e){this._material.useRadianceOverAlpha=!e,this._material.useSpecularOverAlpha=!e}set baseColor(e){this._material.albedoColor=e}get baseColor(){return this._material.albedoColor}set baseColorTexture(e){this._material.albedoTexture=e}get baseColorTexture(){return this._material.albedoTexture}set baseDiffuseRoughness(e){this._material.baseDiffuseRoughness=e,e>0&&(this._material.brdf.baseDiffuseModel=I.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR)}get baseDiffuseRoughness(){return this._material.baseDiffuseRoughness??0}set baseDiffuseRoughnessTexture(e){this._material.baseDiffuseRoughnessTexture=e}get baseDiffuseRoughnessTexture(){return this._material.baseDiffuseRoughnessTexture}set baseMetalness(e){this._material.metallic=e}get baseMetalness(){return this._material.metallic??1}set baseMetalnessTexture(e){this._material.metallicTexture=e}get baseMetalnessTexture(){return this._material.metallicTexture}set useRoughnessFromMetallicTextureGreen(e){this._material.useRoughnessFromMetallicTextureGreen=e,this._material.useRoughnessFromMetallicTextureAlpha=!e}set useMetallicFromMetallicTextureBlue(e){this._material.useMetallnessFromMetallicTextureBlue=e}enableSpecularEdgeColor(e=!1){e&&(this._material.brdf.dielectricSpecularModel=I.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR,this._material.brdf.conductorSpecularModel=I.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR)}configureSpecularGlossiness(){this._specWorkflow=!0,this._material.metallic=null,this._material.roughness=null,this._material.useMicroSurfaceFromReflectivityMapAlpha=!0}set specularWeight(e){this._material.metallicF0Factor=e}get specularWeight(){return this._material.metallicF0Factor??1}set specularWeightTexture(e){e?(this._material.metallicReflectanceTexture=e,this._material.useOnlyMetallicFromMetallicReflectanceTexture=!0):(this._material.metallicReflectanceTexture=null,this._material.useOnlyMetallicFromMetallicReflectanceTexture=!1)}get specularWeightTexture(){return this._material.metallicReflectanceTexture}set specularColor(e){this._specWorkflow?this._material.reflectivityColor=e:this._material.metallicReflectanceColor=e}get specularColor(){return this._specWorkflow?this._material.reflectivityColor:this._material.metallicReflectanceColor}set specularColorTexture(e){this._specWorkflow?(this._material.reflectivityTexture=e,this._material.reflectivityTexture&&(this._material.reflectivityTexture.hasAlpha=!0)):this._material.reflectanceTexture=e}get specularColorTexture(){return this._specWorkflow?this._material.reflectivityTexture:this._material.reflectanceTexture}set specularRoughness(e){this._material.roughness=e}get specularRoughness(){return this._material.roughness??1}set specularRoughnessTexture(e){this.baseMetalnessTexture||(this._material.metallicTexture=e)}get specularRoughnessTexture(){return this._material.metallicTexture}set specularIor(e){this._material.indexOfRefraction=e}get specularIor(){return this._material.indexOfRefraction}get glossiness(){return this._material.microSurface??1}set glossiness(e){this._material.microSurface=e}set emissionColor(e){this._material.emissiveColor=e}get emissionColor(){return this._material.emissiveColor}set emissionLuminance(e){this._material.emissiveIntensity=e}get emissionLuminance(){return this._material.emissiveIntensity}set emissionColorTexture(e){this._material.emissiveTexture=e}get emissionColorTexture(){return this._material.emissiveTexture}set ambientOcclusionTexture(e){this._material.ambientTexture=e,e&&(this._material.useAmbientInGrayScale=!0)}get ambientOcclusionTexture(){return this._material.ambientTexture}set ambientOcclusionTextureStrength(e){this._material.ambientTextureStrength=e}get ambientOcclusionTextureStrength(){return this._material.ambientTextureStrength??1}configureCoat(){this._material.clearCoat.isEnabled=!0,this._material.clearCoat.useRoughnessFromMainTexture=!1,this._material.clearCoat.remapF0OnInterfaceChange=!1}set coatWeight(e){this._material.clearCoat.isEnabled=!0,this._material.clearCoat.intensity=e}get coatWeight(){return this._material.clearCoat.intensity}set coatWeightTexture(e){this._material.clearCoat.isEnabled=!0,this._material.clearCoat.texture=e}get coatWeightTexture(){return this._material.clearCoat.texture}set coatColor(e){this._material.clearCoat.isTintEnabled=e!=oe.White(),this._material.clearCoat.tintColor=e}set coatColorTexture(e){this._material.clearCoat.tintTexture=e}set coatRoughness(e){this._material.clearCoat.isEnabled=!0,this._material.clearCoat.roughness=e}get coatRoughness(){return this._material.clearCoat.roughness??0}set coatRoughnessTexture(e){this._material.clearCoat.isEnabled=!0,this._material.clearCoat.useRoughnessFromMainTexture=!1,this._material.clearCoat.textureRoughness=e}get coatRoughnessTexture(){return this._material.clearCoat.textureRoughness}set coatIor(e){this._material.clearCoat.indexOfRefraction=e}set coatDarkening(e){}set coatDarkeningTexture(e){}set coatRoughnessAnisotropy(e){}get coatRoughnessAnisotropy(){return 0}set geometryCoatTangentAngle(e){}set geometryCoatTangentTexture(e){}get geometryCoatTangentTexture(){return null}set transmissionWeight(e){this._material.subSurface.isRefractionEnabled=e>0,this._material.subSurface.refractionIntensity=e}get transmissionWeight(){return this._material.subSurface.isRefractionEnabled?this._material.subSurface.refractionIntensity:0}set transmissionWeightTexture(e){this._material.subSurface.isRefractionEnabled=!0,this._material.subSurface.refractionIntensityTexture=e,this._material.subSurface.useGltfStyleTextures=!0}set transmissionDepth(e){this.transmissionWeight>0?this._material.subSurface.tintColorAtDistance=e:this.subsurfaceWeight>0&&this._material.subSurface.diffusionDistance.multiplyInPlace(new oe(e,e,e))}get transmissionDepth(){return this.transmissionWeight>0?this._material.subSurface.tintColorAtDistance:0}set transmissionColor(e){this.transmissionWeight>0?this._material.subSurface.tintColor=e:this.subsurfaceWeight>0&&this._material.subSurface.diffusionDistance.multiplyInPlace(e)}get transmissionColor(){return this.transmissionWeight>0?this._material.subSurface.tintColor:this.subsurfaceWeight>0?this._material.subSurface.diffusionDistance:new oe(0,0,0)}set transmissionScatter(e){this._material.subSurface.translucencyColor=e}get transmissionScatter(){return this._material.subSurface.translucencyColor||(this._material.subSurface.translucencyColor=this._material.subSurface.tintColor.clone()),this._material.subSurface.translucencyColor}set transmissionScatterTexture(e){this._transmissionScatterTexture=e}get transmissionScatterTexture(){return this._transmissionScatterTexture}set volumetricScatterStrengthFactor(e){this._volumetricScatterStrengthFactor=e}get volumetricScatterStrengthFactor(){return this._volumetricScatterStrengthFactor}set volumetricScatterStrengthTexture(e){this._volumetricScatterStrengthTexture=e}get volumetricScatterStrengthTexture(){return this._volumetricScatterStrengthTexture}set thinWalledScatterStrengthFactor(e){this._thinWalledScatterStrengthFactor=e}get thinWalledScatterStrengthFactor(){return this._thinWalledScatterStrengthFactor}set thinWalledScatterStrengthTexture(e){this._thinWalledScatterStrengthTexture=e}get thinWalledScatterStrengthTexture(){return this._thinWalledScatterStrengthTexture}set transmissionScatterAnisotropy(e){}set transmissionDispersionAbbeNumber(e){}set transmissionDispersionScale(e){e>0?(this._material.subSurface.isDispersionEnabled=!0,this._material.subSurface.dispersion=20/e):(this._material.subSurface.isDispersionEnabled=!1,this._material.subSurface.dispersion=0)}get refractionBackgroundTexture(){return this._material.subSurface.refractionTexture}set refractionBackgroundTexture(e){this._material.subSurface.refractionTexture=e}configureTransmission(){this._material.subSurface.volumeIndexOfRefraction=1,this._material.subSurface.useAlbedoToTintRefraction=!0,this._material.subSurface.minimumThickness=0,this._material.subSurface.maximumThickness=0}configureVolume(){}set geometryThinWalled(e){}get geometryThinWalled(){return this._material.subSurface.maximumThickness===0}set volumeThicknessTexture(e){this._material.subSurface.thicknessTexture=e,this._material.subSurface.useGltfStyleTextures=!0}set volumeThickness(e){this._material.subSurface.minimumThickness=0,this._material.subSurface.maximumThickness=e,this._material.subSurface.useThicknessAsDepth=!0,e>0&&(this._material.subSurface.volumeIndexOfRefraction=this._material.indexOfRefraction)}configureSubsurface(){this._material.subSurface.useGltfStyleTextures=!0,this._material.subSurface.volumeIndexOfRefraction=1,this._material.subSurface.minimumThickness=0,this._material.subSurface.maximumThickness=0,this._material.subSurface.useAlbedoToTintTranslucency=!1}set subsurfaceWeight(e){this._material.subSurface.isTranslucencyEnabled=e>0,this._material.subSurface.translucencyIntensity=e}get subsurfaceWeight(){return this._material.subSurface.isTranslucencyEnabled?this._material.subSurface.translucencyIntensity:0}set subsurfaceWeightTexture(e){this._material.subSurface.translucencyIntensityTexture=e}set subsurfaceColor(e){this._material.subSurface.translucencyColor=e}set subsurfaceColorTexture(e){this._subsurfaceColorTexture=e}get subsurfaceColorTexture(){return this._subsurfaceColorTexture}set diffuseTransmissionTint(e){this._material.subSurface.tintColor=e}get diffuseTransmissionTint(){return this._material.subSurface.tintColor}set diffuseTransmissionTintTexture(e){this._material.subSurface.translucencyColorTexture=e}get subsurfaceRadius(){return 1}set subsurfaceRadius(e){}get subsurfaceRadiusScale(){return this._material.subSurface.scatteringDiffusionProfile??oe.White()}set subsurfaceRadiusScale(e){this._material.subSurface.scatteringDiffusionProfile=e}set subsurfaceScatterAnisotropy(e){}isTranslucent(){return this.transmissionWeight>0||this.subsurfaceWeight>0}configureFuzz(){this._material.sheen.isEnabled=!0,this._material.sheen.useRoughnessFromMainTexture=!1,this._material.sheen.albedoScaling=!0}set fuzzWeight(e){this._material.sheen.isEnabled=!0,this._material.sheen.intensity=e}set fuzzWeightTexture(e){this._material.sheen.texture||(this._material.sheen.texture=e)}set fuzzColor(e){this._material.sheen.isEnabled=!0,this._material.sheen.color=e}set fuzzColorTexture(e){this._material.sheen.texture=e}set fuzzRoughness(e){this._material.sheen.isEnabled=!0,this._material.sheen.roughness=e}set fuzzRoughnessTexture(e){this._material.sheen.isEnabled=!0,this._material.sheen.textureRoughness=e}set specularRoughnessAnisotropy(e){this._material.anisotropy.isEnabled=!0,this._material.anisotropy.intensity=e}get specularRoughnessAnisotropy(){return this._material.anisotropy.intensity}set geometryTangentAngle(e){this._material.anisotropy.isEnabled=!0,this._material.anisotropy.angle=e}set geometryTangentTexture(e){this._material.anisotropy.isEnabled=!0,this._material.anisotropy.texture=e}get geometryTangentTexture(){return this._material.anisotropy.texture}configureGltfStyleAnisotropy(e=!0){}set thinFilmWeight(e){this._material.iridescence.isEnabled=e>0,this._material.iridescence.intensity=e}set thinFilmIor(e){this._material.iridescence.indexOfRefraction=e}set thinFilmThicknessMinimum(e){this._material.iridescence.minimumThickness=e}set thinFilmThicknessMaximum(e){this._material.iridescence.maximumThickness=e}set thinFilmWeightTexture(e){this._material.iridescence.texture=e}set thinFilmThicknessTexture(e){this._material.iridescence.thicknessTexture=e}set unlit(e){this._material.unlit=e}set geometryOpacity(e){this._material.alpha=e}get geometryOpacity(){return this._material.alpha}set geometryNormalTexture(e){this._material.bumpTexture=e,this._material.forceIrradianceInFragment=!0}get geometryNormalTexture(){return this._material.bumpTexture}setNormalMapInversions(e,t){this._material.invertNormalMapX=e,this._material.invertNormalMapY=t}set geometryCoatNormalTexture(e){this._material.clearCoat.isEnabled=!0,this._material.clearCoat.bumpTexture=e}get geometryCoatNormalTexture(){return this._material.clearCoat.bumpTexture}set geometryCoatNormalTextureScale(e){this._material.clearCoat.bumpTexture&&(this._material.clearCoat.bumpTexture.level=e)}}var F_=Object.freeze({__proto__:null,PBRMaterialLoadingAdapter:P_});const Ns="bonesDeclaration",Xc=`#if NUM_BONE_INFLUENCERS>0
attribute vec4 matricesIndices;attribute vec4 matricesWeights;
#if NUM_BONE_INFLUENCERS>4
attribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;
#endif
#ifndef BAKED_VERTEX_ANIMATION_TEXTURE
#ifdef BONETEXTURE
uniform highp sampler2D boneSampler;uniform vec2 boneTextureInfo;
#else
uniform mat4 mBones[BonesPerMesh];
#endif
#ifdef BONES_VELOCITY_ENABLED
uniform mat4 mPreviousBones[BonesPerMesh];
#endif
#ifdef BONETEXTURE
#define inline
mat4 readMatrixFromRawSampler(sampler2D smp,float index)
{
#if defined(WEBGL2) || defined(WEBGPU)
int offset=int(index)*4; 
int textureWidth=int(boneTextureInfo.x);int y=int(offset)/textureWidth;int x=int(offset) % textureWidth;vec4 m0=texelFetch(smp,ivec2(x+0,y),0);vec4 m1=texelFetch(smp,ivec2(x+1,y),0);vec4 m2=texelFetch(smp,ivec2(x+2,y),0);vec4 m3=texelFetch(smp,ivec2(x+3,y),0);return mat4(m0,m1,m2,m3);
#else
float offset=index*4.0;float y=floor(offset/boneTextureInfo.x);float x=offset-y*boneTextureInfo.x;float dy=1.0/boneTextureInfo.y;float dx=1.0/boneTextureInfo.x;vec4 m0=texture2D(smp,vec2(dx*(x+0.5),dy*(y+0.5)));vec4 m1=texture2D(smp,vec2(dx*(x+1.5),dy*(y+0.5)));vec4 m2=texture2D(smp,vec2(dx*(x+2.5),dy*(y+0.5)));vec4 m3=texture2D(smp,vec2(dx*(x+3.5),dy*(y+0.5))); 
return mat4(m0,m1,m2,m3);
#endif
}
#endif
#endif
#endif
`;N.IncludesShadersStore[Ns]||(N.IncludesShadersStore[Ns]=Xc);const B_={name:Ns,shader:Xc},ys="bakedVertexAnimationDeclaration",Wc=`#ifdef BAKED_VERTEX_ANIMATION_TEXTURE
uniform float bakedVertexAnimationTime;
#if !defined(WEBGL2) && !defined(WEBGPU)
uniform vec2 bakedVertexAnimationTextureSizeInverted;
#endif
uniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTexture;
#ifdef INSTANCES
attribute vec4 bakedVertexAnimationSettingsInstanced;
#endif
#define inline
mat4 readMatrixFromRawSamplerVAT(sampler2D smp,float index,float frame)
{
#if defined(WEBGL2) || defined(WEBGPU)
int offset=int(index)*4;int frameUV=int(frame);vec4 m0=texelFetch(smp,ivec2(offset+0,frameUV),0);vec4 m1=texelFetch(smp,ivec2(offset+1,frameUV),0);vec4 m2=texelFetch(smp,ivec2(offset+2,frameUV),0);vec4 m3=texelFetch(smp,ivec2(offset+3,frameUV),0);return mat4(m0,m1,m2,m3);
#else
float offset=index*4.0;float frameUV=(frame+0.5)*bakedVertexAnimationTextureSizeInverted.y;float dx=bakedVertexAnimationTextureSizeInverted.x;vec4 m0=texture2D(smp,vec2(dx*(offset+0.5),frameUV));vec4 m1=texture2D(smp,vec2(dx*(offset+1.5),frameUV));vec4 m2=texture2D(smp,vec2(dx*(offset+2.5),frameUV));vec4 m3=texture2D(smp,vec2(dx*(offset+3.5),frameUV));return mat4(m0,m1,m2,m3);
#endif
}
#endif
`;N.IncludesShadersStore[ys]||(N.IncludesShadersStore[ys]=Wc);const U_={name:ys,shader:Wc},Os="morphTargetsVertexGlobalDeclaration",zc=`#ifdef MORPHTARGETS
uniform float morphTargetInfluences[NUM_MORPH_INFLUENCERS];
#ifdef MORPHTARGETS_TEXTURE 
uniform float morphTargetTextureIndices[NUM_MORPH_INFLUENCERS];uniform vec3 morphTargetTextureInfo;uniform highp sampler2DArray morphTargets;vec3 readVector3FromRawSampler(int targetIndex,float vertexIndex)
{ 
#if defined(WEBGL2) || defined(WEBGPU)
int textureWidth=int(morphTargetTextureInfo.y);int y=int(vertexIndex)/textureWidth;int x=int(vertexIndex) % textureWidth;return texelFetch(morphTargets,ivec3(x,y,int(morphTargetTextureIndices[targetIndex])),0).xyz;
#else
float y=floor(vertexIndex/morphTargetTextureInfo.y);float x=vertexIndex-y*morphTargetTextureInfo.y;vec3 textureUV=vec3((x+0.5)/morphTargetTextureInfo.y,(y+0.5)/morphTargetTextureInfo.z,morphTargetTextureIndices[targetIndex]);return texture(morphTargets,textureUV).xyz;
#endif
}
vec4 readVector4FromRawSampler(int targetIndex,float vertexIndex)
{ 
#if defined(WEBGL2) || defined(WEBGPU)
int textureWidth=int(morphTargetTextureInfo.y);int y=int(vertexIndex)/textureWidth;int x=int(vertexIndex) % textureWidth;return texelFetch(morphTargets,ivec3(x,y,int(morphTargetTextureIndices[targetIndex])),0);
#else
float y=floor(vertexIndex/morphTargetTextureInfo.y);float x=vertexIndex-y*morphTargetTextureInfo.y;vec3 textureUV=vec3((x+0.5)/morphTargetTextureInfo.y,(y+0.5)/morphTargetTextureInfo.z,morphTargetTextureIndices[targetIndex]);return texture(morphTargets,textureUV);
#endif
}
#endif
#endif
`;N.IncludesShadersStore[Os]||(N.IncludesShadersStore[Os]=zc);const w_={name:Os,shader:zc},Ls="morphTargetsVertexDeclaration",Yc=`#ifdef MORPHTARGETS
#ifndef MORPHTARGETS_TEXTURE
#ifdef MORPHTARGETS_POSITION
attribute vec3 position{X};
#endif
#ifdef MORPHTARGETS_NORMAL
attribute vec3 normal{X};
#endif
#ifdef MORPHTARGETS_TANGENT
attribute vec3 tangent{X};
#endif
#ifdef MORPHTARGETS_UV
attribute vec2 uv_{X};
#endif
#ifdef MORPHTARGETS_UV2
attribute vec2 uv2_{X};
#endif
#ifdef MORPHTARGETS_COLOR
attribute vec4 color{X};
#endif
#elif {X}==0
uniform float morphTargetCount;
#endif
#endif
`;N.IncludesShadersStore[Ls]||(N.IncludesShadersStore[Ls]=Yc);const V_={name:Ls,shader:Yc},Ps="instancesDeclaration",Kc=`#ifdef INSTANCES
attribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;
#ifdef INSTANCESCOLOR
attribute vec4 instanceColor;
#endif
#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)
uniform mat4 world;
#endif
#if defined(VELOCITY) || defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
attribute vec4 previousWorld0;attribute vec4 previousWorld1;attribute vec4 previousWorld2;attribute vec4 previousWorld3;
#ifdef THIN_INSTANCES
uniform mat4 previousWorld;
#endif
#endif
#else
#if !defined(WORLD_UBO)
uniform mat4 world;
#endif
#if defined(VELOCITY) || defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
uniform mat4 previousWorld;
#endif
#endif
`;N.IncludesShadersStore[Ps]||(N.IncludesShadersStore[Ps]=Kc);const k_={name:Ps,shader:Kc},Fs="sceneUboDeclaration",Qc=`layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;
#ifdef MULTIVIEW
mat4 viewProjectionR;
#endif 
mat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};
`;N.IncludesShadersStore[Fs]||(N.IncludesShadersStore[Fs]=Qc);const qc={name:Fs,shader:Qc},Bs="clipPlaneVertexDeclaration",jc=`#ifdef CLIPPLANE
uniform vec4 vClipPlane;varying float fClipDistance;
#endif
#ifdef CLIPPLANE2
uniform vec4 vClipPlane2;varying float fClipDistance2;
#endif
#ifdef CLIPPLANE3
uniform vec4 vClipPlane3;varying float fClipDistance3;
#endif
#ifdef CLIPPLANE4
uniform vec4 vClipPlane4;varying float fClipDistance4;
#endif
#ifdef CLIPPLANE5
uniform vec4 vClipPlane5;varying float fClipDistance5;
#endif
#ifdef CLIPPLANE6
uniform vec4 vClipPlane6;varying float fClipDistance6;
#endif
`;N.IncludesShadersStore[Bs]||(N.IncludesShadersStore[Bs]=jc);const G_={name:Bs,shader:jc},Us="harmonicsFunctions",Zc=`#ifdef USESPHERICALFROMREFLECTIONMAP
#ifdef SPHERICAL_HARMONICS
vec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00
+ vSphericalL1_1*(normal.y)
+ vSphericalL10*(normal.z)
+ vSphericalL11*(normal.x)
+ vSphericalL2_2*(normal.y*normal.x)
+ vSphericalL2_1*(normal.y*normal.z)
+ vSphericalL20*((3.0*normal.z*normal.z)-1.0)
+ vSphericalL21*(normal.z*normal.x)
+ vSphericalL22*(normal.x*normal.x-(normal.y*normal.y));}
#else
vec3 computeEnvironmentIrradiance(vec3 normal) {float Nx=normal.x;float Ny=normal.y;float Nz=normal.z;vec3 C1=vSphericalZZ.rgb;vec3 Cx=vSphericalX.rgb;vec3 Cy=vSphericalY.rgb;vec3 Cz=vSphericalZ.rgb;vec3 Cxx_zz=vSphericalXX_ZZ.rgb;vec3 Cyy_zz=vSphericalYY_ZZ.rgb;vec3 Cxy=vSphericalXY.rgb;vec3 Cyz=vSphericalYZ.rgb;vec3 Czx=vSphericalZX.rgb;vec3 a1=Cyy_zz*Ny+Cy;vec3 a2=Cyz*Nz+a1;vec3 b1=Czx*Nz+Cx;vec3 b2=Cxy*Ny+b1;vec3 b3=Cxx_zz*Nx+b2;vec3 t1=Cz *Nz+C1;vec3 t2=a2 *Ny+t1;vec3 t3=b3 *Nx+t2;return t3;}
#endif
#endif
`;N.IncludesShadersStore[Us]||(N.IncludesShadersStore[Us]=Zc);const Jc={name:Us,shader:Zc},ws="morphTargetsVertexGlobal",$c=`#ifdef MORPHTARGETS
#ifdef MORPHTARGETS_TEXTURE
float vertexID;
#endif
#endif
`;N.IncludesShadersStore[ws]||(N.IncludesShadersStore[ws]=$c);const H_={name:ws,shader:$c},Vs="morphTargetsVertex",ef=`#ifdef MORPHTARGETS
#ifdef MORPHTARGETS_TEXTURE
#if {X}==0
for (int i=0; i<NUM_MORPH_INFLUENCERS; i++) {if (float(i)>=morphTargetCount) break;vertexID=float(gl_VertexID)*morphTargetTextureInfo.x;
#ifdef MORPHTARGETS_POSITION
positionUpdated+=(readVector3FromRawSampler(i,vertexID)-position)*morphTargetInfluences[i];
#endif
#ifdef MORPHTARGETTEXTURE_HASPOSITIONS
vertexID+=1.0;
#endif
#ifdef MORPHTARGETS_NORMAL
normalUpdated+=(readVector3FromRawSampler(i,vertexID) -normal)*morphTargetInfluences[i];
#endif
#ifdef MORPHTARGETTEXTURE_HASNORMALS
vertexID+=1.0;
#endif
#ifdef MORPHTARGETS_UV
uvUpdated+=(readVector3FromRawSampler(i,vertexID).xy-uv)*morphTargetInfluences[i];
#endif
#ifdef MORPHTARGETTEXTURE_HASUVS
vertexID+=1.0;
#endif
#ifdef MORPHTARGETS_TANGENT
tangentUpdated.xyz+=(readVector3FromRawSampler(i,vertexID) -tangent.xyz)*morphTargetInfluences[i];
#endif
#ifdef MORPHTARGETTEXTURE_HASTANGENTS
vertexID+=1.0;
#endif
#ifdef MORPHTARGETS_UV2
uv2Updated+=(readVector3FromRawSampler(i,vertexID).xy-uv2)*morphTargetInfluences[i];
#endif
#ifdef MORPHTARGETTEXTURE_HASUV2S
vertexID+=1.0;
#endif
#ifdef MORPHTARGETS_COLOR
colorUpdated+=(readVector4FromRawSampler(i,vertexID)-color)*morphTargetInfluences[i];
#endif
}
#endif
#else
#ifdef MORPHTARGETS_POSITION
positionUpdated+=(position{X}-position)*morphTargetInfluences[{X}];
#endif
#ifdef MORPHTARGETS_NORMAL
normalUpdated+=(normal{X}-normal)*morphTargetInfluences[{X}];
#endif
#ifdef MORPHTARGETS_TANGENT
tangentUpdated.xyz+=(tangent{X}-tangent.xyz)*morphTargetInfluences[{X}];
#endif
#ifdef MORPHTARGETS_UV
uvUpdated+=(uv_{X}-uv)*morphTargetInfluences[{X}];
#endif
#ifdef MORPHTARGETS_UV2
uv2Updated+=(uv2_{X}-uv2)*morphTargetInfluences[{X}];
#endif
#ifdef MORPHTARGETS_COLOR
colorUpdated+=(color{X}-color)*morphTargetInfluences[{X}];
#endif
#endif
#endif
`;N.IncludesShadersStore[Vs]||(N.IncludesShadersStore[Vs]=ef);const X_={name:Vs,shader:ef},ks="instancesVertex",tf=`#ifdef INSTANCES
mat4 finalWorld=mat4(world0,world1,world2,world3);
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
mat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,
previousWorld2,previousWorld3);
#endif
#ifdef THIN_INSTANCES
finalWorld=world*finalWorld;
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
finalPreviousWorld=previousWorld*finalPreviousWorld;
#endif
#endif
#else
mat4 finalWorld=world;
#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)
mat4 finalPreviousWorld=previousWorld;
#endif
#endif
`;N.IncludesShadersStore[ks]||(N.IncludesShadersStore[ks]=tf);const W_={name:ks,shader:tf},Gs="bonesVertex",sf=`#ifndef BAKED_VERTEX_ANIMATION_TEXTURE
#if NUM_BONE_INFLUENCERS>0
mat4 influence;
#ifdef BONETEXTURE
influence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];
#if NUM_BONE_INFLUENCERS>1
influence+=readMatrixFromRawSampler(boneSampler,matricesIndices[1])*matricesWeights[1];
#endif
#if NUM_BONE_INFLUENCERS>2
influence+=readMatrixFromRawSampler(boneSampler,matricesIndices[2])*matricesWeights[2];
#endif
#if NUM_BONE_INFLUENCERS>3
influence+=readMatrixFromRawSampler(boneSampler,matricesIndices[3])*matricesWeights[3];
#endif
#if NUM_BONE_INFLUENCERS>4
influence+=readMatrixFromRawSampler(boneSampler,matricesIndicesExtra[0])*matricesWeightsExtra[0];
#endif
#if NUM_BONE_INFLUENCERS>5
influence+=readMatrixFromRawSampler(boneSampler,matricesIndicesExtra[1])*matricesWeightsExtra[1];
#endif
#if NUM_BONE_INFLUENCERS>6
influence+=readMatrixFromRawSampler(boneSampler,matricesIndicesExtra[2])*matricesWeightsExtra[2];
#endif
#if NUM_BONE_INFLUENCERS>7
influence+=readMatrixFromRawSampler(boneSampler,matricesIndicesExtra[3])*matricesWeightsExtra[3];
#endif
#else
influence=mBones[int(matricesIndices[0])]*matricesWeights[0];
#if NUM_BONE_INFLUENCERS>1
influence+=mBones[int(matricesIndices[1])]*matricesWeights[1];
#endif
#if NUM_BONE_INFLUENCERS>2
influence+=mBones[int(matricesIndices[2])]*matricesWeights[2];
#endif
#if NUM_BONE_INFLUENCERS>3
influence+=mBones[int(matricesIndices[3])]*matricesWeights[3];
#endif
#if NUM_BONE_INFLUENCERS>4
influence+=mBones[int(matricesIndicesExtra[0])]*matricesWeightsExtra[0];
#endif
#if NUM_BONE_INFLUENCERS>5
influence+=mBones[int(matricesIndicesExtra[1])]*matricesWeightsExtra[1];
#endif
#if NUM_BONE_INFLUENCERS>6
influence+=mBones[int(matricesIndicesExtra[2])]*matricesWeightsExtra[2];
#endif
#if NUM_BONE_INFLUENCERS>7
influence+=mBones[int(matricesIndicesExtra[3])]*matricesWeightsExtra[3];
#endif
#endif
finalWorld=finalWorld*influence;
#endif
#endif
`;N.IncludesShadersStore[Gs]||(N.IncludesShadersStore[Gs]=sf);const z_={name:Gs,shader:sf},Hs="bakedVertexAnimation",nf=`#ifdef BAKED_VERTEX_ANIMATION_TEXTURE
{
#ifdef INSTANCES
#define BVASNAME bakedVertexAnimationSettingsInstanced
#else
#define BVASNAME bakedVertexAnimationSettings
#endif
float VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME.z;float VATSpeed=BVASNAME.w;float totalFrames=VATEndFrame-VATStartFrame+1.0;float time=bakedVertexAnimationTime*VATSpeed/totalFrames;float frameCorrection=time<1.0 ? 0.0 : 1.0;float numOfFrames=totalFrames-frameCorrection;float VATFrameNum=fract(time)*numOfFrames;VATFrameNum=mod(VATFrameNum+VATOffsetFrame,numOfFrames);VATFrameNum=floor(VATFrameNum);VATFrameNum+=VATStartFrame+frameCorrection;mat4 VATInfluence;VATInfluence=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndices[0],VATFrameNum)*matricesWeights[0];
#if NUM_BONE_INFLUENCERS>1
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndices[1],VATFrameNum)*matricesWeights[1];
#endif
#if NUM_BONE_INFLUENCERS>2
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndices[2],VATFrameNum)*matricesWeights[2];
#endif
#if NUM_BONE_INFLUENCERS>3
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndices[3],VATFrameNum)*matricesWeights[3];
#endif
#if NUM_BONE_INFLUENCERS>4
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndicesExtra[0],VATFrameNum)*matricesWeightsExtra[0];
#endif
#if NUM_BONE_INFLUENCERS>5
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndicesExtra[1],VATFrameNum)*matricesWeightsExtra[1];
#endif
#if NUM_BONE_INFLUENCERS>6
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndicesExtra[2],VATFrameNum)*matricesWeightsExtra[2];
#endif
#if NUM_BONE_INFLUENCERS>7
VATInfluence+=readMatrixFromRawSamplerVAT(bakedVertexAnimationTexture,matricesIndicesExtra[3],VATFrameNum)*matricesWeightsExtra[3];
#endif
finalWorld=finalWorld*VATInfluence;}
#endif
`;N.IncludesShadersStore[Hs]||(N.IncludesShadersStore[Hs]=nf);const Y_={name:Hs,shader:nf},Xs="clipPlaneVertex",rf=`#ifdef CLIPPLANE
fClipDistance=dot(worldPos,vClipPlane);
#endif
#ifdef CLIPPLANE2
fClipDistance2=dot(worldPos,vClipPlane2);
#endif
#ifdef CLIPPLANE3
fClipDistance3=dot(worldPos,vClipPlane3);
#endif
#ifdef CLIPPLANE4
fClipDistance4=dot(worldPos,vClipPlane4);
#endif
#ifdef CLIPPLANE5
fClipDistance5=dot(worldPos,vClipPlane5);
#endif
#ifdef CLIPPLANE6
fClipDistance6=dot(worldPos,vClipPlane6);
#endif
`;N.IncludesShadersStore[Xs]||(N.IncludesShadersStore[Xs]=rf);const K_={name:Xs,shader:rf},Ws="bumpVertex",af=`#if defined(BUMP) || defined(BENTNORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)
#if defined(TANGENT) && defined(NORMAL)
vec3 tbnNormal=normalize(normalUpdated);vec3 tbnTangent=normalize(tangentUpdated.xyz);vec3 tbnBitangent=cross(tbnNormal,tbnTangent)*tangentUpdated.w;vTBN=mat3(finalWorld)*mat3(tbnTangent,tbnBitangent,tbnNormal);
#endif
#endif
`;N.IncludesShadersStore[Ws]||(N.IncludesShadersStore[Ws]=af);const Q_={name:Ws,shader:af},zs="clipPlaneFragmentDeclaration",of=`#ifdef CLIPPLANE
varying float fClipDistance;
#endif
#ifdef CLIPPLANE2
varying float fClipDistance2;
#endif
#ifdef CLIPPLANE3
varying float fClipDistance3;
#endif
#ifdef CLIPPLANE4
varying float fClipDistance4;
#endif
#ifdef CLIPPLANE5
varying float fClipDistance5;
#endif
#ifdef CLIPPLANE6
varying float fClipDistance6;
#endif
`;N.IncludesShadersStore[zs]||(N.IncludesShadersStore[zs]=of);const q_={name:zs,shader:of},Ys="bumpFragmentMainFunctions",lf=`#ifndef TEXRD_DEFINED
#define TEXRD(s,uv) texture2D(s,uv)
#define TEXRD_DEFINED
#endif
#if defined(BUMP) || defined(BENTNORMAL) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)
#if defined(TANGENT) && defined(NORMAL)
varying mat3 vTBN;
#endif
#ifdef OBJECTSPACE_NORMALMAP
uniform mat4 normalMatrix;
#if defined(WEBGL2) || defined(WEBGPU)
mat4 toNormalMatrix(mat4 wMatrix)
{mat4 ret=inverse(wMatrix);ret=transpose(ret);ret[0][3]=0.;ret[1][3]=0.;ret[2][3]=0.;ret[3]=vec4(0.,0.,0.,1.);return ret;}
#else
mat4 toNormalMatrix(mat4 m)
{float
a00=m[0][0],a01=m[0][1],a02=m[0][2],a03=m[0][3],
a10=m[1][0],a11=m[1][1],a12=m[1][2],a13=m[1][3],
a20=m[2][0],a21=m[2][1],a22=m[2][2],a23=m[2][3],
a30=m[3][0],a31=m[3][1],a32=m[3][2],a33=m[3][3],
b00=a00*a11-a01*a10,
b01=a00*a12-a02*a10,
b02=a00*a13-a03*a10,
b03=a01*a12-a02*a11,
b04=a01*a13-a03*a11,
b05=a02*a13-a03*a12,
b06=a20*a31-a21*a30,
b07=a20*a32-a22*a30,
b08=a20*a33-a23*a30,
b09=a21*a32-a22*a31,
b10=a21*a33-a23*a31,
b11=a22*a33-a23*a32,
det=b00*b11-b01*b10+b02*b09+b03*b08-b04*b07+b05*b06;mat4 mi=mat4(
a11*b11-a12*b10+a13*b09,
a02*b10-a01*b11-a03*b09,
a31*b05-a32*b04+a33*b03,
a22*b04-a21*b05-a23*b03,
a12*b08-a10*b11-a13*b07,
a00*b11-a02*b08+a03*b07,
a32*b02-a30*b05-a33*b01,
a20*b05-a22*b02+a23*b01,
a10*b10-a11*b08+a13*b06,
a01*b08-a00*b10-a03*b06,
a30*b04-a31*b02+a33*b00,
a21*b02-a20*b04-a23*b00,
a11*b07-a10*b09-a12*b06,
a00*b09-a01*b07+a02*b06,
a31*b01-a30*b03-a32*b00,
a20*b03-a21*b01+a22*b00)/det;return mat4(mi[0][0],mi[1][0],mi[2][0],mi[3][0],
mi[0][1],mi[1][1],mi[2][1],mi[3][1],
mi[0][2],mi[1][2],mi[2][2],mi[3][2],
mi[0][3],mi[1][3],mi[2][3],mi[3][3]);}
#endif
#endif
vec3 perturbNormalBase(mat3 cotangentFrame,vec3 normal,float scale)
{
#ifdef NORMALXYSCALE
normal=normalize(normal*vec3(scale,scale,1.0));
#endif
return normalize(cotangentFrame*normal);}
vec3 perturbNormal(mat3 cotangentFrame,vec3 textureSample,float scale)
{return perturbNormalBase(cotangentFrame,textureSample*2.0-1.0,scale);}
mat3 cotangent_frame(vec3 normal,vec3 p,vec2 uv,vec2 tangentSpaceParams)
{vec3 dp1=dFdx(p);vec3 dp2=dFdy(p);vec2 duv1=dFdx(uv);vec2 duv2=dFdy(uv);vec3 dp2perp=cross(dp2,normal);vec3 dp1perp=cross(normal,dp1);vec3 tangent=dp2perp*duv1.x+dp1perp*duv2.x;vec3 bitangent=dp2perp*duv1.y+dp1perp*duv2.y;tangent*=tangentSpaceParams.x;bitangent*=tangentSpaceParams.y;float det=max(dot(tangent,tangent),dot(bitangent,bitangent));float invmax=det==0.0 ? 0.0 : inversesqrt(det);return mat3(tangent*invmax,bitangent*invmax,normal);}
#endif
`;N.IncludesShadersStore[Ys]||(N.IncludesShadersStore[Ys]=lf);const j_={name:Ys,shader:lf},Ks="samplerFragmentDeclaration",cf=`#ifdef _DEFINENAME_
#if _DEFINENAME_DIRECTUV==1
#define v_VARYINGNAME_UV vMainUV1
#elif _DEFINENAME_DIRECTUV==2
#define v_VARYINGNAME_UV vMainUV2
#elif _DEFINENAME_DIRECTUV==3
#define v_VARYINGNAME_UV vMainUV3
#elif _DEFINENAME_DIRECTUV==4
#define v_VARYINGNAME_UV vMainUV4
#elif _DEFINENAME_DIRECTUV==5
#define v_VARYINGNAME_UV vMainUV5
#elif _DEFINENAME_DIRECTUV==6
#define v_VARYINGNAME_UV vMainUV6
#else
varying vec2 v_VARYINGNAME_UV;
#endif
uniform sampler2D _SAMPLERNAME_Sampler;
#endif
`;N.IncludesShadersStore[Ks]||(N.IncludesShadersStore[Ks]=cf);const Z_={name:Ks,shader:cf},Qs="bumpFragmentFunctions",ff=`#if defined(BUMP)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)
#endif
#if defined(DETAIL)
#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)
#endif
#if defined(BUMP) && defined(PARALLAX)
const float minSamples=4.;const float maxSamples=15.;const int iMaxSamples=15;vec2 parallaxOcclusion(vec3 vViewDirCoT,vec3 vNormalCoT,vec2 texCoord,float parallaxScale) {float parallaxLimit=length(vViewDirCoT.xy)/vViewDirCoT.z;parallaxLimit*=parallaxScale;vec2 vOffsetDir=normalize(vViewDirCoT.xy);vec2 vMaxOffset=vOffsetDir*parallaxLimit;float numSamples=maxSamples+(dot(vViewDirCoT,vNormalCoT)*(minSamples-maxSamples));float stepSize=1.0/numSamples;float currRayHeight=1.0;vec2 vCurrOffset=vec2(0,0);vec2 vLastOffset=vec2(0,0);float lastSampledHeight=1.0;float currSampledHeight=1.0;bool keepWorking=true;for (int i=0; i<iMaxSamples; i++)
{currSampledHeight=texture2D(bumpSampler,texCoord+vCurrOffset).w;if (!keepWorking)
{}
else if (currSampledHeight>currRayHeight)
{float delta1=currSampledHeight-currRayHeight;float delta2=(currRayHeight+stepSize)-lastSampledHeight;float ratio=delta1/(delta1+delta2);vCurrOffset=(ratio)* vLastOffset+(1.0-ratio)*vCurrOffset;keepWorking=false;}
else
{currRayHeight-=stepSize;vLastOffset=vCurrOffset;
#ifdef PARALLAX_RHS
vCurrOffset-=stepSize*vMaxOffset;
#else
vCurrOffset+=stepSize*vMaxOffset;
#endif
lastSampledHeight=currSampledHeight;}}
return vCurrOffset;}
vec2 parallaxOffset(vec3 viewDir,float heightScale)
{float height=texture2D(bumpSampler,vBumpUV).w;vec2 texCoordOffset=heightScale*viewDir.xy*height;
#ifdef PARALLAX_RHS
return texCoordOffset;
#else
return -texCoordOffset;
#endif
}
#endif
`;N.IncludesShadersStore[Qs]||(N.IncludesShadersStore[Qs]=ff);const J_={name:Qs,shader:ff},qs="pbrFragmentReflectionDeclaration",uf=`#ifdef REFLECTION
#ifdef REFLECTIONMAP_3D
#define sampleReflection(s,c) textureCube(s,c)
uniform samplerCube reflectionSampler;
#ifdef LODBASEDMICROSFURACE
#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)
#else
uniform samplerCube reflectionSamplerLow;uniform samplerCube reflectionSamplerHigh;
#endif
#ifdef USEIRRADIANCEMAP
uniform samplerCube irradianceSampler;
#endif
#else
#define sampleReflection(s,c) texture2D(s,c)
uniform sampler2D reflectionSampler;
#ifdef LODBASEDMICROSFURACE
#define sampleReflectionLod(s,c,l) texture2DLodEXT(s,c,l)
#else
uniform sampler2D reflectionSamplerLow;uniform sampler2D reflectionSamplerHigh;
#endif
#ifdef USEIRRADIANCEMAP
uniform sampler2D irradianceSampler;
#endif
#endif
#ifdef REFLECTIONMAP_SKYBOX
varying vec3 vPositionUVW;
#else
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
varying vec3 vDirectionW;
#endif
#endif
#endif
`;N.IncludesShadersStore[qs]||(N.IncludesShadersStore[qs]=uf);const $_={name:qs,shader:uf},js="pbrBRDFFunctions",hf=`#define FRESNEL_MAXIMUM_ON_ROUGH 0.25
#define BRDF_DIFFUSE_MODEL_EON 0
#define BRDF_DIFFUSE_MODEL_BURLEY 1
#define BRDF_DIFFUSE_MODEL_LAMBERT 2
#define BRDF_DIFFUSE_MODEL_LEGACY 3
#define DIELECTRIC_SPECULAR_MODEL_GLTF 0
#define DIELECTRIC_SPECULAR_MODEL_OPENPBR 1
#define CONDUCTOR_SPECULAR_MODEL_GLTF 0
#define CONDUCTOR_SPECULAR_MODEL_OPENPBR 1
#if !defined(PBR_VERTEX_SHADER) && !defined(OPENPBR_VERTEX_SHADER)
#ifdef MS_BRDF_ENERGY_CONSERVATION
vec3 getEnergyConservationFactor(const vec3 specularEnvironmentR0,const vec3 environmentBrdf) {return 1.0+specularEnvironmentR0*(1.0/environmentBrdf.y-1.0);}
#endif
#if CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR
#define F82_COS_THETA_MAX 0.142857143
#define F82_ONE_MINUS_CTM_POW5 0.462664366 
#define F82_ONE_MINUS_CTM_POW6 0.396569457 
#define F82_B_DENOMINATOR_RECIP 17.6512785 
#define BRDF_Z_SCALE 16.0
vec3 getF82Specular(float NdotV,vec3 F0,vec3 edgeTint,float roughness) {vec3 white_minus_F0=vec3(1.0)-F0;vec3 b=(F0+white_minus_F0*F82_ONE_MINUS_CTM_POW5)*(vec3(1.0)-edgeTint)*F82_B_DENOMINATOR_RECIP;float cos_theta=max(roughness,NdotV);float one_minus_cos_theta=1.0-cos_theta;vec3 offset_from_F0=(white_minus_F0-b*cos_theta*one_minus_cos_theta)*pow(one_minus_cos_theta,5.0);return clamp(F0+offset_from_F0,0.0,1.0);}
vec3 getF82B(vec3 F0,vec3 edgeTint) {return (F0+(vec3(1.0)-F0)*F82_ONE_MINUS_CTM_POW5)*(vec3(1.0)-edgeTint)*F82_B_DENOMINATOR_RECIP;}
vec3 getF82DirectionalAlbedo(vec3 F0,vec3 F90,vec3 b,vec3 environmentBrdf) {return (F90-F0)*environmentBrdf.x+F0*environmentBrdf.y-b*environmentBrdf.z;}
vec3 getF82AverageFresnel(vec3 F0,vec3 b) {return F0+(vec3(1.0)-F0)/21.0-b/126.0;}
#endif
#ifdef FUZZENVIRONMENTBRDF
vec3 getFuzzBRDFLookup(float NdotV,float perceptualRoughness) {vec2 UV=vec2(perceptualRoughness,NdotV);vec4 brdfLookup=texture2D(environmentFuzzBrdfSampler,UV);const vec2 RiRange=vec2(0.0,0.75);const vec2 ARange =vec2(0.005,0.88);const vec2 BRange =vec2(-0.18,0.002);brdfLookup.r=mix(ARange.x, ARange.y, brdfLookup.r);brdfLookup.g=mix(BRange.x, BRange.y, brdfLookup.g);brdfLookup.b=mix(RiRange.x,RiRange.y,brdfLookup.b);return brdfLookup.rgb;}
#endif
#ifdef ENVIRONMENTBRDF
vec3 getBRDFLookup(float NdotV,float perceptualRoughness) {vec2 UV=vec2(NdotV,perceptualRoughness);vec4 brdfLookup=texture2D(environmentBrdfSampler,UV);
#ifdef ENVIRONMENTBRDF_RGBD
brdfLookup.rgb=fromRGBD(brdfLookup.rgba);
#endif
return brdfLookup.rgb;}
vec3 getReflectanceFromBRDFLookup(const vec3 specularEnvironmentR0,const vec3 specularEnvironmentR90,const vec3 environmentBrdf) {
#ifdef BRDF_V_HEIGHT_CORRELATED
vec3 reflectance=(specularEnvironmentR90-specularEnvironmentR0)*environmentBrdf.x+specularEnvironmentR0*environmentBrdf.y;
#else
vec3 reflectance=specularEnvironmentR0*environmentBrdf.x+specularEnvironmentR90*environmentBrdf.y;
#endif
return reflectance;}
vec3 getReflectanceFromBRDFLookup(const vec3 specularEnvironmentR0,const vec3 environmentBrdf) {
#ifdef BRDF_V_HEIGHT_CORRELATED
vec3 reflectance=mix(environmentBrdf.xxx,environmentBrdf.yyy,specularEnvironmentR0);
#else
vec3 reflectance=specularEnvironmentR0*environmentBrdf.x+environmentBrdf.y;
#endif
return reflectance;}
#endif
/* NOT USED
#if defined(SHEEN) && defined(SHEEN_SOFTER)
float getBRDFLookupCharlieSheen(float NdotV,float perceptualRoughness)
{float c=1.0-NdotV;float c3=c*c*c;return 0.65584461*c3+1.0/(4.16526551+exp(-7.97291361*perceptualRoughness+6.33516894));}
#endif
*/
#if !defined(ENVIRONMENTBRDF) || defined(REFLECTIONMAP_SKYBOX) || defined(ALPHAFRESNEL)
vec3 getReflectanceFromAnalyticalBRDFLookup_Jones(float VdotN,vec3 reflectance0,vec3 reflectance90,float smoothness)
{float weight=mix(FRESNEL_MAXIMUM_ON_ROUGH,1.0,smoothness);return reflectance0+weight*(reflectance90-reflectance0)*pow5(saturate(1.0-VdotN));}
#endif
#if defined(SHEEN) && defined(ENVIRONMENTBRDF)
/**
* The sheen BRDF not containing F can be easily stored in the blue channel of the BRDF texture.
* The blue channel contains DCharlie*VAshikhmin*NdotL as a lokkup table
*/
vec3 getSheenReflectanceFromBRDFLookup(const vec3 reflectance0,const vec3 environmentBrdf) {vec3 sheenEnvironmentReflectance=reflectance0*environmentBrdf.b;return sheenEnvironmentReflectance;}
#endif
vec3 fresnelSchlickGGX(float VdotH,vec3 reflectance0,vec3 reflectance90)
{return reflectance0+(reflectance90-reflectance0)*pow5(1.0-VdotH);}
float fresnelSchlickGGX(float VdotH,float reflectance0,float reflectance90)
{return reflectance0+(reflectance90-reflectance0)*pow5(1.0-VdotH);}
#ifdef CLEARCOAT
vec3 getR0RemappedForClearCoat(vec3 f0) {
#ifdef CLEARCOAT_DEFAULTIOR
#ifdef MOBILE
return saturate(f0*(f0*0.526868+0.529324)-0.0482256);
#else
return saturate(f0*(f0*(0.941892-0.263008*f0)+0.346479)-0.0285998);
#endif
#else
vec3 s=sqrt(f0);vec3 t=(vClearCoatRefractionParams.z+vClearCoatRefractionParams.w*s)/(vClearCoatRefractionParams.w+vClearCoatRefractionParams.z*s);return square(t);
#endif
}
#endif
#ifdef IRIDESCENCE
const mat3 XYZ_TO_REC709=mat3(
3.2404542,-0.9692660, 0.0556434,
-1.5371385, 1.8760108,-0.2040259,
-0.4985314, 0.0415560, 1.0572252
);vec3 getIORTfromAirToSurfaceR0(vec3 f0) {vec3 sqrtF0=sqrt(f0);return (1.+sqrtF0)/(1.-sqrtF0);}
vec3 getR0fromIORs(vec3 iorT,float iorI) {return square((iorT-vec3(iorI))/(iorT+vec3(iorI)));}
float getR0fromIORs(float iorT,float iorI) {return square((iorT-iorI)/(iorT+iorI));}
vec3 evalSensitivity(float opd,vec3 shift) {float phase=2.0*PI*opd*1.0e-9;const vec3 val=vec3(5.4856e-13,4.4201e-13,5.2481e-13);const vec3 pos=vec3(1.6810e+06,1.7953e+06,2.2084e+06);const vec3 var=vec3(4.3278e+09,9.3046e+09,6.6121e+09);vec3 xyz=val*sqrt(2.0*PI*var)*cos(pos*phase+shift)*exp(-square(phase)*var);xyz.x+=9.7470e-14*sqrt(2.0*PI*4.5282e+09)*cos(2.2399e+06*phase+shift[0])*exp(-4.5282e+09*square(phase));xyz/=1.0685e-7;vec3 srgb=XYZ_TO_REC709*xyz;return srgb;}
vec3 evalIridescence(float outsideIOR,float eta2,float cosTheta1,float thinFilmThickness,vec3 baseF0) {vec3 I=vec3(1.0);float iridescenceIOR=mix(outsideIOR,eta2,smoothstep(0.0,0.03,thinFilmThickness));float sinTheta2Sq=square(outsideIOR/iridescenceIOR)*(1.0-square(cosTheta1));float cosTheta2Sq=1.0-sinTheta2Sq;if (cosTheta2Sq<0.0) {return I;}
float cosTheta2=sqrt(cosTheta2Sq);float R0=getR0fromIORs(iridescenceIOR,outsideIOR);float R12=fresnelSchlickGGX(cosTheta1,R0,1.);float R21=R12;float T121=1.0-R12;float phi12=0.0;if (iridescenceIOR<outsideIOR) phi12=PI;float phi21=PI-phi12;vec3 baseIOR=getIORTfromAirToSurfaceR0(clamp(baseF0,0.0,0.9999)); 
vec3 R1=getR0fromIORs(baseIOR,iridescenceIOR);float maxR1=max(R1.r,max(R1.g,R1.b));if (maxR1<1e-6) {return max(vec3(R12),vec3(0.0));}
vec3 R23=fresnelSchlickGGX(cosTheta2,R1,vec3(1.));vec3 phi23=vec3(0.0);if (baseIOR[0]<iridescenceIOR) phi23[0]=PI;if (baseIOR[1]<iridescenceIOR) phi23[1]=PI;if (baseIOR[2]<iridescenceIOR) phi23[2]=PI;float opd=2.0*iridescenceIOR*thinFilmThickness*cosTheta2;vec3 phi=vec3(phi21)+phi23;vec3 R123=clamp(R12*R23,1e-5,0.9999);vec3 r123=sqrt(R123);vec3 Rs=square(T121)*R23/(vec3(1.0)-R123);vec3 C0=R12+Rs;I=C0;vec3 Cm=Rs-T121;for (int m=1; m<=2; ++m)
{Cm*=r123;vec3 Sm=2.0*evalSensitivity(float(m)*opd,float(m)*phi);I+=Cm*Sm;}
return max(I,vec3(0.0));}
#endif
float normalDistributionFunction_TrowbridgeReitzGGX(float NdotH,float alphaG)
{float a2=square(alphaG);float d=NdotH*NdotH*(a2-1.0)+1.0;return a2/(PI*d*d);}
#ifdef SHEEN
float normalDistributionFunction_CharlieSheen(float NdotH,float alphaG)
{float invR=1./alphaG;float cos2h=NdotH*NdotH;float sin2h=1.-cos2h;return (2.+invR)*pow(sin2h,invR*.5)/(2.*PI);}
#endif
#ifdef ANISOTROPIC
float normalDistributionFunction_BurleyGGX_Anisotropic(float NdotH,float TdotH,float BdotH,const vec2 alphaTB) {float a2=alphaTB.x*alphaTB.y;vec3 v=vec3(alphaTB.y*TdotH,alphaTB.x *BdotH,a2*NdotH);float v2=dot(v,v);float w2=a2/v2;return a2*w2*w2*RECIPROCAL_PI;}
#endif
#ifdef BRDF_V_HEIGHT_CORRELATED
float smithVisibility_GGXCorrelated(float NdotL,float NdotV,float alphaG) {
#ifdef MOBILE
float GGXV=NdotL*(NdotV*(1.0-alphaG)+alphaG);float GGXL=NdotV*(NdotL*(1.0-alphaG)+alphaG);return 0.5/(GGXV+GGXL);
#else
float a2=alphaG*alphaG;float GGXV=NdotL*sqrt(NdotV*(NdotV-a2*NdotV)+a2);float GGXL=NdotV*sqrt(NdotL*(NdotL-a2*NdotL)+a2);return 0.5/(GGXV+GGXL);
#endif
}
#else
float smithVisibilityG1_TrowbridgeReitzGGXFast(float dot,float alphaG)
{
#ifdef MOBILE
return 1.0/(dot+alphaG+(1.0-alphaG)*dot ));
#else
float alphaSquared=alphaG*alphaG;return 1.0/(dot+sqrt(alphaSquared+(1.0-alphaSquared)*dot*dot));
#endif
}
float smithVisibility_TrowbridgeReitzGGXFast(float NdotL,float NdotV,float alphaG)
{float visibility=smithVisibilityG1_TrowbridgeReitzGGXFast(NdotL,alphaG)*smithVisibilityG1_TrowbridgeReitzGGXFast(NdotV,alphaG);return visibility;}
#endif
#ifdef ANISOTROPIC
float smithVisibility_GGXCorrelated_Anisotropic(float NdotL,float NdotV,float TdotV,float BdotV,float TdotL,float BdotL,const vec2 alphaTB) {float lambdaV=NdotL*length(vec3(alphaTB.x*TdotV,alphaTB.y*BdotV,NdotV));float lambdaL=NdotV*length(vec3(alphaTB.x*TdotL,alphaTB.y*BdotL,NdotL));float v=0.5/(lambdaV+lambdaL);return v;}
#endif
#ifdef CLEARCOAT
float visibility_Kelemen(float VdotH) {return 0.25/(VdotH*VdotH); }
#endif
#ifdef SHEEN
float visibility_Ashikhmin(float NdotL,float NdotV)
{return 1./(4.*(NdotL+NdotV-NdotL*NdotV));}
/* NOT USED
#ifdef SHEEN_SOFTER
float l(float x,float alphaG)
{float oneMinusAlphaSq=(1.0-alphaG)*(1.0-alphaG);float a=mix(21.5473,25.3245,oneMinusAlphaSq);float b=mix(3.82987,3.32435,oneMinusAlphaSq);float c=mix(0.19823,0.16801,oneMinusAlphaSq);float d=mix(-1.97760,-1.27393,oneMinusAlphaSq);float e=mix(-4.32054,-4.85967,oneMinusAlphaSq);return a/(1.0+b*pow(x,c))+d*x+e;}
float lambdaSheen(float cosTheta,float alphaG)
{return abs(cosTheta)<0.5 ? exp(l(cosTheta,alphaG)) : exp(2.0*l(0.5,alphaG)-l(1.0-cosTheta,alphaG));}
float visibility_CharlieSheen(float NdotL,float NdotV,float alphaG)
{float G=1.0/(1.0+lambdaSheen(NdotV,alphaG)+lambdaSheen(NdotL,alphaG));return G/(4.0*NdotV*NdotL);}
#endif
*/
#endif
float diffuseBRDF_Burley(float NdotL,float NdotV,float VdotH,float roughness) {float diffuseFresnelNV=pow5(saturateEps(1.0-NdotL));float diffuseFresnelNL=pow5(saturateEps(1.0-NdotV));float diffuseFresnel90=0.5+2.0*VdotH*VdotH*roughness;float fresnel =
(1.0+(diffuseFresnel90-1.0)*diffuseFresnelNL) *
(1.0+(diffuseFresnel90-1.0)*diffuseFresnelNV);return fresnel/PI;}
const float constant1_FON=0.5-2.0/(3.0*PI);const float constant2_FON=2.0/3.0-28.0/(15.0*PI);float E_FON_approx(float mu,float roughness)
{float sigma=roughness; 
float mucomp=1.0-mu;float mucomp2=mucomp*mucomp;const mat2 Gcoeffs=mat2(0.0571085289,-0.332181442,
0.491881867,0.0714429953);float GoverPi=dot(Gcoeffs*vec2(mucomp,mucomp2),vec2(1.0,mucomp2));return (1.0+sigma*GoverPi)/(1.0+constant1_FON*sigma);}
vec3 diffuseBRDF_EON(vec3 albedo,float roughness,float NdotL,float NdotV,float LdotV)
{vec3 rho=albedo;float sigma=roughness; 
float mu_i=NdotL; 
float mu_o=NdotV; 
float s=LdotV-mu_i*mu_o; 
float sovertF=s>0.0 ? s/max(mu_i,mu_o) : s; 
float AF=1.0/(1.0+constant1_FON*sigma); 
vec3 f_ss=(rho*RECIPROCAL_PI)*AF*(1.0+sigma*sovertF); 
float EFo=E_FON_approx(mu_o,sigma); 
float EFi=E_FON_approx(mu_i,sigma); 
float avgEF=AF*(1.0+constant2_FON*sigma); 
vec3 rho_ms=(rho*rho)*avgEF/(vec3(1.0)-rho*(1.0-avgEF));const float eps=1.0e-7;vec3 f_ms=(rho_ms*RECIPROCAL_PI)*max(eps,1.0-EFo) 
* max(eps,1.0-EFi)
/ max(eps,1.0-avgEF);return (f_ss+f_ms);}
#ifdef SS_TRANSLUCENCY
vec3 transmittanceBRDF_Burley(const vec3 tintColor,const vec3 diffusionDistance,float thickness) {vec3 S=1./maxEps(diffusionDistance);vec3 temp=exp((-0.333333333*thickness)*S);return tintColor.rgb*0.25*(temp*temp*temp+3.0*temp);}
float computeWrappedDiffuseNdotL(float NdotL,float w) {float t=1.0+w;float invt2=1.0/square(t);return saturate((NdotL+w)*invt2);}
#endif
#endif 
`;N.IncludesShadersStore[js]||(N.IncludesShadersStore[js]=hf);const df={name:js,shader:hf},Zs="pbrIBLFunctions",_f=`#if defined(REFLECTION) || defined(SS_REFRACTION)
float getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels);return lod;}
float getLinearLodFromRoughness(float cubeMapDimensionPixels,float roughness) {float lod=log2(cubeMapDimensionPixels)*roughness;return lod;}
#endif
#if defined(ENVIRONMENTBRDF) && defined(RADIANCEOCCLUSION)
float environmentRadianceOcclusion(float ambientOcclusion,float NdotVUnclamped) {float temp=NdotVUnclamped+ambientOcclusion;return saturate(square(temp)-1.0+ambientOcclusion);}
#endif
#if defined(BENTNORMAL) && defined(REFLECTION)
#ifdef GL_FRAGMENT_PRECISION_HIGH
highp float bentNormalSGOverlap(highp float axisDistanceSquared,highp float spread,highp float reflectionSpread) {highp float distanceSquared=clamp(axisDistanceSquared,0.0,4.0);highp float spreadProduct=spread*reflectionSpread;highp float spreadDifference=spread-reflectionSpread;highp float productLength=sqrt(spreadDifference*spreadDifference+spreadProduct*(4.0-distanceSquared));highp float exponent=-distanceSquared/max(productLength+spread+reflectionSpread,1e-30);highp float x=2.0*productLength/max(spreadProduct,1e-30);highp float overlap=spread*(1.0-exp(-x))/max(productLength,1e-30);if (x<0.01) {overlap=2.0*spread/max(spreadProduct,1e-30)*(1.0-x*(0.5-x/6.0));}
return exp(exponent)*overlap;}
highp float bentNormalSGOcclusion(highp float bentDistanceSquared,highp float normalDistanceSquared,highp float NdotV,highp float ambientOcclusion,highp float alphaG) {highp float visibility=saturate(ambientOcclusion);highp float coneCos=sqrt(1.0-visibility);highp float visibilitySpread=visibility/(1.0+coneCos);highp float reflectionSpread=2.0*alphaG*alphaG*saturate(NdotV);highp float visible=bentNormalSGOverlap(bentDistanceSquared,visibilitySpread,reflectionSpread);highp float hemisphere=bentNormalSGOverlap(normalDistanceSquared,1.0,reflectionSpread);return min(1.0,visible/hemisphere);}
highp float environmentBentNormalOcclusion(highp vec3 bentNormal,highp vec3 reflectionDirection,highp vec3 normal,highp float NdotV,highp float ambientOcclusion,highp float alphaG) {highp float visibility=saturate(ambientOcclusion);if (visibility==0.0 || visibility==1.0) {return visibility;}
highp float coneSin=sqrt(visibility);highp float cosBentNormal=dot(bentNormal,normal);highp vec3 axis=bentNormal;if (cosBentNormal<coneSin) {highp vec3 tangent=bentNormal-cosBentNormal*normal;highp float tangentLength=length(tangent);axis=normal;if (tangentLength>1e-6) {axis=coneSin*normal+sqrt(1.0-visibility)*tangent/tangentLength;}}
highp vec3 bentDelta=axis-reflectionDirection;highp vec3 normalDelta=normal-reflectionDirection;return bentNormalSGOcclusion(dot(bentDelta,bentDelta),dot(normalDelta,normalDelta),NdotV,visibility,alphaG);}
#else
float environmentBentNormalOcclusion(vec3 bentNormal,vec3 reflectionDirection,vec3 normal,float NdotV,float ambientOcclusion,float alphaG) {return saturate(ambientOcclusion);}
#endif
#endif
#if defined(ENVIRONMENTBRDF) && defined(HORIZONOCCLUSION)
float environmentHorizonOcclusion(vec3 view,vec3 normal,vec3 geometricNormal) {vec3 reflection=reflect(view,normal);float temp=saturate(1.0+1.1*dot(reflection,geometricNormal));return square(temp);}
#endif
#if defined(LODINREFLECTIONALPHA) || defined(SS_LODINREFRACTIONALPHA)
#define UNPACK_LOD(x) (1.0-x)*255.0
float getLodFromAlphaG(float cubeMapDimensionPixels,float alphaG,float NdotV) {float microsurfaceAverageSlope=alphaG;microsurfaceAverageSlope*=sqrt(abs(NdotV));return getLodFromAlphaG(cubeMapDimensionPixels,microsurfaceAverageSlope);}
#endif
`;N.IncludesShadersStore[Zs]||(N.IncludesShadersStore[Zs]=_f);const em={name:Zs,shader:_f},Js="reflectionFunction",mf=`vec3 computeFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)
{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return vec3(s,t,0); }
vec3 computeMirroredFixedEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 direction)
{float lon=atan(direction.z,direction.x);float lat=acos(direction.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return vec3(1.0-s,t,0); }
vec3 computeEquirectangularCoords(vec4 worldPos,vec3 worldNormal,vec3 eyePosition,mat4 reflectionMatrix)
{vec3 cameraToVertex=normalize(worldPos.xyz-eyePosition);vec3 r=normalize(reflect(cameraToVertex,worldNormal));r=vec3(reflectionMatrix*vec4(r,0));float lon=atan(r.z,r.x);float lat=acos(r.y);vec2 sphereCoords=vec2(lon,lat)*RECIPROCAL_PI2*2.0;float s=sphereCoords.x*0.5+0.5;float t=sphereCoords.y;return vec3(s,t,0);}
vec3 computeSphericalCoords(vec4 worldPos,vec3 worldNormal,mat4 view,mat4 reflectionMatrix)
{vec3 viewDir=normalize(vec3(view*worldPos));vec3 viewNormal=normalize(vec3(view*vec4(worldNormal,0.0)));vec3 r=reflect(viewDir,viewNormal);r=vec3(reflectionMatrix*vec4(r,0));r.z=r.z-1.0;float m=2.0*length(r);return vec3(r.x/m+0.5,1.0-r.y/m-0.5,0);}
vec3 computePlanarCoords(vec4 worldPos,vec3 worldNormal,vec3 eyePosition,mat4 reflectionMatrix)
{vec3 viewDir=worldPos.xyz-eyePosition;vec3 coords=normalize(reflect(viewDir,worldNormal));return vec3(reflectionMatrix*vec4(coords,1));}
vec3 computeCubicCoords(vec4 worldPos,vec3 worldNormal,vec3 eyePosition,mat4 reflectionMatrix)
{vec3 viewDir=normalize(worldPos.xyz-eyePosition);vec3 coords=reflect(viewDir,worldNormal);coords=vec3(reflectionMatrix*vec4(coords,0));
#ifdef INVERTCUBICMAP
coords.y*=-1.0;
#endif
return coords;}
vec3 computeCubicLocalCoords(vec4 worldPos,vec3 worldNormal,vec3 eyePosition,mat4 reflectionMatrix,vec3 reflectionSize,vec3 reflectionPosition)
{vec3 viewDir=normalize(worldPos.xyz-eyePosition);vec3 coords=reflect(viewDir,worldNormal);coords=parallaxCorrectNormal(worldPos.xyz,coords,reflectionSize,reflectionPosition);coords=vec3(reflectionMatrix*vec4(coords,0));
#ifdef INVERTCUBICMAP
coords.y*=-1.0;
#endif
return coords;}
vec3 computeProjectionCoords(vec4 worldPos,mat4 view,mat4 reflectionMatrix)
{return vec3(reflectionMatrix*(view*worldPos));}
vec3 computeSkyBoxCoords(vec3 positionW,mat4 reflectionMatrix)
{return vec3(reflectionMatrix*vec4(positionW,1.));}
#ifdef REFLECTION
vec3 computeReflectionCoords(vec4 worldPos,vec3 worldNormal)
{
#ifdef REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED
vec3 direction=normalize(vDirectionW);return computeMirroredFixedEquirectangularCoords(worldPos,worldNormal,direction);
#endif
#ifdef REFLECTIONMAP_EQUIRECTANGULAR_FIXED
vec3 direction=normalize(vDirectionW);return computeFixedEquirectangularCoords(worldPos,worldNormal,direction);
#endif
#ifdef REFLECTIONMAP_EQUIRECTANGULAR
return computeEquirectangularCoords(worldPos,worldNormal,vEyePosition.xyz,reflectionMatrix);
#endif
#ifdef REFLECTIONMAP_SPHERICAL
return computeSphericalCoords(worldPos,worldNormal,view,reflectionMatrix);
#endif
#ifdef REFLECTIONMAP_PLANAR
return computePlanarCoords(worldPos,worldNormal,vEyePosition.xyz,reflectionMatrix);
#endif
#ifdef REFLECTIONMAP_CUBIC
#ifdef USE_LOCAL_REFLECTIONMAP_CUBIC
return computeCubicLocalCoords(worldPos,worldNormal,vEyePosition.xyz,reflectionMatrix,vReflectionSize,vReflectionPosition);
#else
return computeCubicCoords(worldPos,worldNormal,vEyePosition.xyz,reflectionMatrix);
#endif
#endif
#ifdef REFLECTIONMAP_PROJECTION
return computeProjectionCoords(worldPos,view,reflectionMatrix);
#endif
#ifdef REFLECTIONMAP_SKYBOX
return computeSkyBoxCoords(vPositionUVW,reflectionMatrix);
#endif
#ifdef REFLECTIONMAP_EXPLICIT
return vec3(0,0,0);
#endif
}
#endif
`;N.IncludesShadersStore[Js]||(N.IncludesShadersStore[Js]=mf);const tm={name:Js,shader:mf},$s="clipPlaneFragment",gf=`#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)
if (false) {}
#endif
#ifdef CLIPPLANE
else if (fClipDistance>0.0)
{discard;}
#endif
#ifdef CLIPPLANE2
else if (fClipDistance2>0.0)
{discard;}
#endif
#ifdef CLIPPLANE3
else if (fClipDistance3>0.0)
{discard;}
#endif
#ifdef CLIPPLANE4
else if (fClipDistance4>0.0)
{discard;}
#endif
#ifdef CLIPPLANE5
else if (fClipDistance5>0.0)
{discard;}
#endif
#ifdef CLIPPLANE6
else if (fClipDistance6>0.0)
{discard;}
#endif
`;N.IncludesShadersStore[$s]||(N.IncludesShadersStore[$s]=gf);const im={name:$s,shader:gf},en="bumpFragment",pf=`vec2 uvOffset=vec2(0.0,0.0);
#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)
#ifdef NORMALXYSCALE
float normalScale=1.0;
#elif defined(BUMP)
float normalScale=vBumpInfos.y;
#else
float normalScale=1.0;
#endif
#if defined(TANGENT) && defined(NORMAL)
mat3 TBN=vTBN;
#elif defined(BUMP)
vec2 TBNUV=gl_FrontFacing ? vBumpUV : -vBumpUV;mat3 TBN=cotangent_frame(normalW*normalScale,vPositionW,TBNUV,vTangentSpaceParams);
#else
vec2 TBNUV=gl_FrontFacing ? vDetailUV : -vDetailUV;mat3 TBN=cotangent_frame(normalW*normalScale,vPositionW,TBNUV,vec2(1.,1.));
#endif
#elif defined(ANISOTROPIC)
#if defined(TANGENT) && defined(NORMAL)
mat3 TBN=vTBN;
#else
vec2 TBNUV=gl_FrontFacing ? vMainUV1 : -vMainUV1;mat3 TBN=cotangent_frame(normalW,vPositionW,TBNUV,vec2(1.,1.));
#endif
#endif
#ifdef PARALLAX
mat3 invTBN=transposeMat3(TBN);
#ifdef PARALLAXOCCLUSION
uvOffset=parallaxOcclusion(invTBN*-viewDirectionW,invTBN*normalW,vBumpUV,vBumpInfos.z);
#else
uvOffset=parallaxOffset(invTBN*viewDirectionW,vBumpInfos.z);
#endif
#endif
#ifdef DETAIL
vec4 detailColor=texture2D(detailSampler,vDetailUV+uvOffset);vec2 detailNormalRG=detailColor.wy*2.0-1.0;float detailNormalB=sqrt(1.-saturate(dot(detailNormalRG,detailNormalRG)));vec3 detailNormal=vec3(detailNormalRG,detailNormalB);
#endif
#ifdef BUMP
#ifdef OBJECTSPACE_NORMALMAP
#define CUSTOM_FRAGMENT_BUMP_FRAGMENT
normalW=normalize(TEXRD(bumpSampler,vBumpUV).xyz *2.0-1.0);normalW=normalize(mat3(normalMatrix)*normalW);
#elif !defined(DETAIL)
normalW=perturbNormal(TBN,TEXRD(bumpSampler,vBumpUV+uvOffset).xyz,vBumpInfos.y);
#else
vec3 bumpNormal=TEXRD(bumpSampler,vBumpUV+uvOffset).xyz*2.0-1.0;
#if DETAIL_NORMALBLENDMETHOD==0 
detailNormal.xy*=vDetailInfos.z;vec3 blendedNormal=normalize(vec3(bumpNormal.xy+detailNormal.xy,bumpNormal.z*detailNormal.z));
#elif DETAIL_NORMALBLENDMETHOD==1 
detailNormal.xy*=vDetailInfos.z;bumpNormal+=vec3(0.0,0.0,1.0);detailNormal*=vec3(-1.0,-1.0,1.0);vec3 blendedNormal=bumpNormal*dot(bumpNormal,detailNormal)/bumpNormal.z-detailNormal;
#endif
normalW=perturbNormalBase(TBN,blendedNormal,vBumpInfos.y);
#endif
#elif defined(DETAIL)
detailNormal.xy*=vDetailInfos.z;normalW=perturbNormalBase(TBN,detailNormal,vDetailInfos.z);
#endif
`;N.IncludesShadersStore[en]||(N.IncludesShadersStore[en]=pf);const sm={name:en,shader:pf},tn="decalVertexDeclaration",Ef=`#ifdef DECAL
uniform vec4 vDecalInfos;uniform mat4 decalMatrix;
#endif
`;N.IncludesShadersStore[tn]||(N.IncludesShadersStore[tn]=Ef);const nm={name:tn,shader:Ef},sn="meshUboDeclaration",Tf=`#ifdef WEBGL2
uniform mat4 world;uniform float visibility;
#else
layout(std140,column_major) uniform;uniform Mesh
{mat4 world;float visibility;};
#endif
#define WORLD_UBO
`;N.IncludesShadersStore[sn]||(N.IncludesShadersStore[sn]=Tf);const Af={name:sn,shader:Tf},nn="uvAttributeDeclaration",If=`#ifdef UV{X}
attribute vec2 uv{X};
#endif
`;N.IncludesShadersStore[nn]||(N.IncludesShadersStore[nn]=If);const rm={name:nn,shader:If},rn="mainUVVaryingDeclaration",Sf=`#ifdef MAINUV{X}
varying vec2 vMainUV{X};
#endif
`;N.IncludesShadersStore[rn]||(N.IncludesShadersStore[rn]=Sf);const vf={name:rn,shader:Sf},an="prePassVertexDeclaration",Rf=`#ifdef PREPASS
#ifdef PREPASS_LOCAL_POSITION
varying vec3 vPosition;
#endif
#ifdef PREPASS_DEPTH
varying vec3 vViewPos;
#endif
#ifdef PREPASS_NORMALIZED_VIEW_DEPTH
varying float vNormViewDepth;
#endif
#if defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR)
uniform mat4 previousViewProjection;varying vec4 vCurrentPosition;varying vec4 vPreviousPosition;
#endif
#endif
`;N.IncludesShadersStore[an]||(N.IncludesShadersStore[an]=Rf);const am={name:an,shader:Rf},on="samplerVertexDeclaration",Cf=`#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0
varying vec2 v_VARYINGNAME_UV;
#endif
`;N.IncludesShadersStore[on]||(N.IncludesShadersStore[on]=Cf);const om={name:on,shader:Cf},ln="lightVxFragmentDeclaration",xf=`#ifdef LIGHT{X}
uniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};
#ifdef SPECULARTERM
uniform vec4 vLightSpecular{X};
#else
vec4 vLightSpecular{X}=vec4(0.);
#endif
#ifdef SHADOW{X}
#ifdef SHADOWCSM{X}
uniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{X}];varying vec4 vPositionFromLight{X}[SHADOWCSMNUM_CASCADES{X}];varying float vDepthMetric{X}[SHADOWCSMNUM_CASCADES{X}];varying vec4 vPositionFromCamera{X};
#elif defined(SHADOWCUBE{X})
#else
varying vec4 vPositionFromLight{X};varying float vDepthMetric{X};uniform mat4 lightMatrix{X};
#endif
uniform vec4 shadowsInfo{X};uniform vec2 depthValues{X};
#endif
#ifdef SPOTLIGHT{X}
uniform vec4 vLightDirection{X};uniform vec4 vLightFalloff{X};
#elif defined(POINTLIGHT{X})
uniform vec4 vLightFalloff{X};
#elif defined(HEMILIGHT{X})
uniform vec3 vLightGround{X};
#endif
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
uniform vec4 vLightWidth{X};uniform vec4 vLightHeight{X};
#endif
#endif
`;N.IncludesShadersStore[ln]||(N.IncludesShadersStore[ln]=xf);const lm={name:ln,shader:xf},cn="lightVxUboDeclaration",Mf=`#ifdef LIGHT{X}
uniform Light{X}
{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;
#ifdef SPOTLIGHT{X}
vec4 vLightDirection;vec4 vLightFalloff;
#elif defined(POINTLIGHT{X})
vec4 vLightFalloff;
#elif defined(HEMILIGHT{X})
vec3 vLightGround;
#elif defined(CLUSTLIGHT{X})
vec2 vSliceData;vec2 vSliceRanges[CLUSTLIGHT_SLICES];
#endif
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
vec4 vLightWidth;vec4 vLightHeight;
#endif
vec4 shadowsInfo;vec2 depthValues;} light{X};
#ifdef SHADOW{X}
#ifdef SHADOWCSM{X}
uniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{X}];varying vec4 vPositionFromLight{X}[SHADOWCSMNUM_CASCADES{X}];varying float vDepthMetric{X}[SHADOWCSMNUM_CASCADES{X}];varying vec4 vPositionFromCamera{X};
#elif defined(SHADOWCUBE{X})
#else
varying vec4 vPositionFromLight{X};varying float vDepthMetric{X};uniform mat4 lightMatrix{X};
#endif
#endif
#endif
`;N.IncludesShadersStore[cn]||(N.IncludesShadersStore[cn]=Mf);const cm={name:cn,shader:Mf},fn="prePassVertex",bf=`#ifdef PREPASS_DEPTH
vViewPos=(view*worldPos).rgb;
#endif
#ifdef PREPASS_NORMALIZED_VIEW_DEPTH
vNormViewDepth=((view*worldPos).z-cameraInfo.x)/(cameraInfo.y-cameraInfo.x);
#endif
#ifdef PREPASS_LOCAL_POSITION
vPosition=positionUpdated.xyz;
#endif
#if (defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR)) && defined(BONES_VELOCITY_ENABLED)
vCurrentPosition=viewProjection*worldPos;
#if NUM_BONE_INFLUENCERS>0
mat4 previousInfluence;previousInfluence=mPreviousBones[int(matricesIndices[0])]*matricesWeights[0];
#if NUM_BONE_INFLUENCERS>1
previousInfluence+=mPreviousBones[int(matricesIndices[1])]*matricesWeights[1];
#endif 
#if NUM_BONE_INFLUENCERS>2
previousInfluence+=mPreviousBones[int(matricesIndices[2])]*matricesWeights[2];
#endif 
#if NUM_BONE_INFLUENCERS>3
previousInfluence+=mPreviousBones[int(matricesIndices[3])]*matricesWeights[3];
#endif
#if NUM_BONE_INFLUENCERS>4
previousInfluence+=mPreviousBones[int(matricesIndicesExtra[0])]*matricesWeightsExtra[0];
#endif 
#if NUM_BONE_INFLUENCERS>5
previousInfluence+=mPreviousBones[int(matricesIndicesExtra[1])]*matricesWeightsExtra[1];
#endif 
#if NUM_BONE_INFLUENCERS>6
previousInfluence+=mPreviousBones[int(matricesIndicesExtra[2])]*matricesWeightsExtra[2];
#endif 
#if NUM_BONE_INFLUENCERS>7
previousInfluence+=mPreviousBones[int(matricesIndicesExtra[3])]*matricesWeightsExtra[3];
#endif
vPreviousPosition=previousViewProjection*finalPreviousWorld*previousInfluence*vec4(positionUpdated,1.0);
#else
vPreviousPosition=previousViewProjection*finalPreviousWorld*vec4(positionUpdated,1.0);
#endif
#endif
`;N.IncludesShadersStore[fn]||(N.IncludesShadersStore[fn]=bf);const fm={name:fn,shader:bf},un="uvVariableDeclaration",Df=`#if !defined(UV{X}) && defined(MAINUV{X})
vec2 uv{X}=vec2(0.,0.);
#endif
#ifdef MAINUV{X}
vMainUV{X}=uv{X};
#endif
`;N.IncludesShadersStore[un]||(N.IncludesShadersStore[un]=Df);const um={name:un,shader:Df},hn="samplerVertexImplementation",Nf=`#if defined(_DEFINENAME_) && _DEFINENAME_DIRECTUV==0
if (v_INFONAME_==0.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uvUpdated,1.0,0.0));}
#ifdef UV2
else if (v_INFONAME_==1.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv2Updated,1.0,0.0));}
#endif
#ifdef UV3
else if (v_INFONAME_==2.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv3,1.0,0.0));}
#endif
#ifdef UV4
else if (v_INFONAME_==3.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv4,1.0,0.0));}
#endif
#ifdef UV5
else if (v_INFONAME_==4.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv5,1.0,0.0));}
#endif
#ifdef UV6
else if (v_INFONAME_==5.)
{v_VARYINGNAME_UV=vec2(_MATRIXNAME_Matrix*vec4(uv6,1.0,0.0));}
#endif
#endif
`;N.IncludesShadersStore[hn]||(N.IncludesShadersStore[hn]=Nf);const hm={name:hn,shader:Nf},dn="fogVertex",yf=`#ifdef FOG
vFogDistance=(view*worldPos).xyz;
#endif
`;N.IncludesShadersStore[dn]||(N.IncludesShadersStore[dn]=yf);const dm={name:dn,shader:yf},_n="shadowsVertex",Of=`#ifdef SHADOWS
#if defined(SHADOWCSM{X})
vPositionFromCamera{X}=view*worldPos;for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++) {vPositionFromLight{X}[i]=lightMatrix{X}[i]*worldPos;
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric{X}[i]=(-vPositionFromLight{X}[i].z+light{X}.depthValues.x)/light{X}.depthValues.y;
#else
vDepthMetric{X}[i]=(vPositionFromLight{X}[i].z+light{X}.depthValues.x)/light{X}.depthValues.y;
#endif
}
#elif defined(SHADOW{X}) && !defined(SHADOWCUBE{X})
vPositionFromLight{X}=lightMatrix{X}*worldPos;
#ifdef USE_REVERSE_DEPTHBUFFER
vDepthMetric{X}=(-vPositionFromLight{X}.z+light{X}.depthValues.x)/light{X}.depthValues.y;
#else
vDepthMetric{X}=(vPositionFromLight{X}.z+light{X}.depthValues.x)/light{X}.depthValues.y;
#endif
#endif
#endif
`;N.IncludesShadersStore[_n]||(N.IncludesShadersStore[_n]=Of);const _m={name:_n,shader:Of},mn="vertexColorMixing",Lf=`#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
vColor=vec4(1.0);
#ifdef VERTEXCOLOR
#ifdef VERTEXALPHA
vColor*=colorUpdated;
#else
vColor.rgb*=colorUpdated.rgb;
#endif
#endif
#ifdef INSTANCESCOLOR
vColor*=instanceColor;
#endif
#endif
`;N.IncludesShadersStore[mn]||(N.IncludesShadersStore[mn]=Lf);const mm={name:mn,shader:Lf},gn="oitDeclaration",Pf=`#ifdef ORDER_INDEPENDENT_TRANSPARENCY
#extension GL_EXT_draw_buffers : require
layout(location=0) out vec2 depth; 
layout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;
#define MAX_DEPTH 99999.0
highp vec4 gl_FragColor;uniform highp sampler2D oitDepthSampler;uniform sampler2D oitFrontColorSampler;
#endif
`;N.IncludesShadersStore[gn]||(N.IncludesShadersStore[gn]=Pf);const gm={name:gn,shader:Pf},pn="decalFragmentDeclaration",Ff=`#ifdef DECAL
uniform vec4 vDecalInfos;
#endif
`;N.IncludesShadersStore[pn]||(N.IncludesShadersStore[pn]=Ff);const pm={name:pn,shader:Ff},En="pbrFragmentExtraDeclaration",Bf=`varying vec3 vPositionW;
#if defined(MULTIVIEW) && (defined(REFRACTED_BACKGROUND_EYE_LAYERS) || defined(SS_REFRACTIONMAP_EYE_LAYERS))
varying float vEyeLayer;vec3 eyeLayerProjectionCoords(vec3 positionW) {vec4 clip=(vEyeLayer<0.5 ? viewProjection : viewProjectionR)*vec4(positionW,1.0);return vec3(0.5*(clip.x+clip.w),0.5*(clip.w-clip.y),clip.w);}
#endif
#if DEBUGMODE>0
varying vec4 vClipSpacePosition;
#endif
#include<mainUVVaryingDeclaration>[1..7]
#ifdef NORMAL
varying vec3 vNormalW;
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
varying vec3 vEnvironmentIrradiance;
#endif
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
`;N.IncludesShadersStore[En]||(N.IncludesShadersStore[En]=Bf);const Em={name:En,shader:Bf},Tn="lightFragmentDeclaration",Uf=`#ifdef LIGHT{X}
uniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};
#ifdef SPECULARTERM
uniform vec4 vLightSpecular{X};
#else
vec4 vLightSpecular{X}=vec4(0.);
#endif
#ifdef SHADOW{X}
#ifdef SHADOWCSM{X}
uniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{X}];uniform float viewFrustumZ{X}[SHADOWCSMNUM_CASCADES{X}];uniform float frustumLengths{X}[SHADOWCSMNUM_CASCADES{X}];uniform float cascadeBlendFactor{X};varying vec4 vPositionFromLight{X}[SHADOWCSMNUM_CASCADES{X}];varying float vDepthMetric{X}[SHADOWCSMNUM_CASCADES{X}];varying vec4 vPositionFromCamera{X};
#if defined(SHADOWPCSS{X})
uniform highp sampler2DArrayShadow shadowTexture{X};uniform highp sampler2DArray depthTexture{X};uniform vec2 lightSizeUVCorrection{X}[SHADOWCSMNUM_CASCADES{X}];uniform float depthCorrection{X}[SHADOWCSMNUM_CASCADES{X}];uniform float penumbraDarkness{X};
#elif defined(SHADOWPCF{X})
uniform highp sampler2DArrayShadow shadowTexture{X};
#else
uniform highp sampler2DArray shadowTexture{X};
#endif
#ifdef SHADOWCSMDEBUG{X}
const vec3 vCascadeColorsMultiplier{X}[8]=vec3[8]
(
vec3 ( 1.5,0.0,0.0 ),
vec3 ( 0.0,1.5,0.0 ),
vec3 ( 0.0,0.0,5.5 ),
vec3 ( 1.5,0.0,5.5 ),
vec3 ( 1.5,1.5,0.0 ),
vec3 ( 1.0,1.0,1.0 ),
vec3 ( 0.0,1.0,5.5 ),
vec3 ( 0.5,3.5,0.75 )
);vec3 shadowDebug{X};
#endif
#ifdef SHADOWCSMUSESHADOWMAXZ{X}
int index{X}=-1;
#else
int index{X}=SHADOWCSMNUM_CASCADES{X}-1;
#endif
float diff{X}=0.;
#elif defined(SHADOWCUBE{X})
uniform samplerCube shadowTexture{X};
#else
varying vec4 vPositionFromLight{X};varying float vDepthMetric{X};
#if defined(SHADOWPCSS{X})
uniform highp sampler2DShadow shadowTexture{X};uniform highp sampler2D depthTexture{X};
#elif defined(SHADOWPCF{X})
uniform highp sampler2DShadow shadowTexture{X};
#else
uniform sampler2D shadowTexture{X};
#endif
uniform mat4 lightMatrix{X};
#endif
uniform vec4 shadowsInfo{X};uniform vec2 depthValues{X};
#endif
#ifdef SPOTLIGHT{X}
uniform vec4 vLightDirection{X};uniform vec4 vLightFalloff{X};
#elif defined(POINTLIGHT{X})
uniform vec4 vLightFalloff{X};
#elif defined(HEMILIGHT{X})
uniform vec3 vLightGround{X};
#endif
#ifdef AREALIGHT{X}
uniform vec4 vLightWidth{X};uniform vec4 vLightHeight{X};
#ifdef RECTAREALIGHTEMISSIONTEXTURE{X}
uniform sampler2D rectAreaLightEmissionTexture{X};
#endif
#endif
#ifdef IESLIGHTTEXTURE{X}
uniform sampler2D iesLightTexture{X};
#endif
#ifdef PROJECTEDLIGHTTEXTURE{X}
uniform mat4 textureProjectionMatrix{X};uniform sampler2D projectionLightTexture{X};
#endif
#ifdef CLUSTLIGHT{X}
uniform vec2 vSliceData{X};uniform vec2 vSliceRanges{X}[CLUSTLIGHT_SLICES];uniform sampler2D lightDataTexture{X};uniform highp sampler2D tileMaskTexture{X};
#endif
#endif
`;N.IncludesShadersStore[Tn]||(N.IncludesShadersStore[Tn]=Uf);const Tm={name:Tn,shader:Uf},An="lightUboDeclaration",wf=`#ifdef LIGHT{X}
uniform Light{X}
{vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;
#ifdef SPOTLIGHT{X}
vec4 vLightDirection;vec4 vLightFalloff;
#elif defined(POINTLIGHT{X})
vec4 vLightFalloff;
#elif defined(HEMILIGHT{X})
vec3 vLightGround;
#elif defined(CLUSTLIGHT{X})
vec2 vSliceData;vec2 vSliceRanges[CLUSTLIGHT_SLICES];
#endif
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
vec4 vLightWidth;vec4 vLightHeight;
#endif
vec4 shadowsInfo;vec2 depthValues;} light{X};
#ifdef IESLIGHTTEXTURE{X}
uniform sampler2D iesLightTexture{X};
#endif
#ifdef RECTAREALIGHTEMISSIONTEXTURE{X}
uniform sampler2D rectAreaLightEmissionTexture{X};
#endif
#ifdef PROJECTEDLIGHTTEXTURE{X}
uniform mat4 textureProjectionMatrix{X};uniform sampler2D projectionLightTexture{X};
#endif
#ifdef CLUSTLIGHT{X}
uniform sampler2D lightDataTexture{X};uniform highp sampler2D tileMaskTexture{X};
#endif
#ifdef SHADOW{X}
#ifdef SHADOWCSM{X}
uniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{X}];uniform float viewFrustumZ{X}[SHADOWCSMNUM_CASCADES{X}];uniform float frustumLengths{X}[SHADOWCSMNUM_CASCADES{X}];uniform float cascadeBlendFactor{X};varying vec4 vPositionFromLight{X}[SHADOWCSMNUM_CASCADES{X}];varying float vDepthMetric{X}[SHADOWCSMNUM_CASCADES{X}];varying vec4 vPositionFromCamera{X};
#if defined(SHADOWPCSS{X})
uniform highp sampler2DArrayShadow shadowTexture{X};uniform highp sampler2DArray depthTexture{X};uniform vec2 lightSizeUVCorrection{X}[SHADOWCSMNUM_CASCADES{X}];uniform float depthCorrection{X}[SHADOWCSMNUM_CASCADES{X}];uniform float penumbraDarkness{X};
#elif defined(SHADOWPCF{X})
uniform highp sampler2DArrayShadow shadowTexture{X};
#else
uniform highp sampler2DArray shadowTexture{X};
#endif
#ifdef SHADOWCSMDEBUG{X}
const vec3 vCascadeColorsMultiplier{X}[8]=vec3[8]
(
vec3 ( 1.5,0.0,0.0 ),
vec3 ( 0.0,1.5,0.0 ),
vec3 ( 0.0,0.0,5.5 ),
vec3 ( 1.5,0.0,5.5 ),
vec3 ( 1.5,1.5,0.0 ),
vec3 ( 1.0,1.0,1.0 ),
vec3 ( 0.0,1.0,5.5 ),
vec3 ( 0.5,3.5,0.75 )
);vec3 shadowDebug{X};
#endif
#ifdef SHADOWCSMUSESHADOWMAXZ{X}
int index{X}=-1;
#else
int index{X}=SHADOWCSMNUM_CASCADES{X}-1;
#endif
float diff{X}=0.;
#elif defined(SHADOWCUBE{X})
uniform samplerCube shadowTexture{X}; 
#else
varying vec4 vPositionFromLight{X};varying float vDepthMetric{X};
#if defined(SHADOWPCSS{X})
uniform highp sampler2DShadow shadowTexture{X};uniform highp sampler2D depthTexture{X};
#elif defined(SHADOWPCF{X})
uniform highp sampler2DShadow shadowTexture{X};
#else
uniform sampler2D shadowTexture{X};
#endif
uniform mat4 lightMatrix{X};
#endif
#endif
#endif
`;N.IncludesShadersStore[An]||(N.IncludesShadersStore[An]=wf);const Am={name:An,shader:wf},In="imageProcessingDeclaration",Vf=`#ifdef EXPOSURE
uniform float exposureLinear;
#endif
#ifdef CONTRAST
uniform float contrast;
#endif
#ifdef WHITEBALANCE
uniform mat3 whiteBalanceMatrix;
#endif
#if defined(VIGNETTE) || defined(DITHER)
uniform vec2 vInverseScreenSize;
#endif
#ifdef VIGNETTE
uniform vec4 vignetteSettings1;uniform vec4 vignetteSettings2;
#endif
#ifdef COLORCURVES
uniform vec4 vCameraColorCurveNegative;uniform vec4 vCameraColorCurveNeutral;uniform vec4 vCameraColorCurvePositive;
#endif
#ifdef COLORGRADING
#ifdef COLORGRADING3D
uniform highp sampler3D txColorTransform;
#else
uniform sampler2D txColorTransform;
#endif
uniform vec4 colorTransformSettings;
#endif
#ifdef DITHER
uniform float ditherIntensity;
#endif
`;N.IncludesShadersStore[In]||(N.IncludesShadersStore[In]=Vf);const Im={name:In,shader:Vf},Sn="textureRepetitionFunctions",kf=`#if TEXTURE_REPETITION_MODE>0
vec4 _texRepHash4(vec2 p) {return fract(sin(vec4(
1.0+dot(p,vec2(37.0,17.0)),
2.0+dot(p,vec2(11.0,47.0)),
3.0+dot(p,vec2(41.0,29.0)),
4.0+dot(p,vec2(23.0,31.0))
))*103.0);}
#endif
#if TEXTURE_REPETITION_MODE==1
vec4 _texRepSample(sampler2D samp,vec2 uv) {float k=texture2D(samp,0.005*uv).x;float index=k*8.0;float f=fract(index);float i=floor(index+0.5);float ib=floor(index);f=min(f,1.0-f)*2.0;vec2 offa=sin(vec2(3.0,7.0)*i);vec2 offb=sin(vec2(3.0,7.0)*ib);vec2 dx=dFdx(uv);vec2 dy=dFdy(uv);vec4 cola=textureGrad(samp,uv+0.3*offa,dx,dy);vec4 colb=textureGrad(samp,uv+0.3*offb,dx,dy);float colSum=cola.x+cola.y+cola.z-colb.x-colb.y-colb.z;return mix(cola,colb,smoothstep(0.2,0.8,f-0.1*colSum));}
#elif TEXTURE_REPETITION_MODE==2
#ifndef TEXTURE_REPETITION_M_PI
#define TEXTURE_REPETITION_M_PI 3.14159265358979
#endif
vec2 _texRepHexHash(vec2 p) {vec2 r=mat2(127.1,269.5,311.7,183.3)*p;return fract(sin(r)*43758.5453);}
void _texRepTriangleGrid(
out float w1,out float w2,out float w3,
out ivec2 vertex1,out ivec2 vertex2,out ivec2 vertex3,
vec2 st
) {st*=2.0*sqrt(3.0);mat2 gridToSkewedGrid=mat2(1.0,0.0,-0.57735027,1.15470054);vec2 skewedCoord=gridToSkewedGrid*st;ivec2 baseId=ivec2(floor(skewedCoord));vec3 temp=vec3(fract(skewedCoord),0.0);temp.z=1.0-temp.x-temp.y;float s=step(0.0,-temp.z);float s2=2.0*s-1.0;w1=-temp.z*s2;w2=s-temp.y*s2;w3=s-temp.x*s2;vertex1=baseId+ivec2(int(s),int(s));vertex2=baseId+ivec2(int(s),int(1.0-s));vertex3=baseId+ivec2(int(1.0-s),int(s));}
vec2 _texRepMakeCenST(ivec2 Vertex) {mat2 invSkewMat=mat2(1.0,0.0,0.5,1.0/1.15470054);return (invSkewMat*vec2(Vertex))/(2.0*sqrt(3.0));}
mat2 _texRepLoadRot2x2(ivec2 idx,float rotStr) {float angle=float(abs(idx.x*idx.y)+abs(idx.x+idx.y))+TEXTURE_REPETITION_M_PI;angle=mod(angle,2.0*TEXTURE_REPETITION_M_PI);if (angle<0.0) angle+=2.0*TEXTURE_REPETITION_M_PI;if (angle>TEXTURE_REPETITION_M_PI) angle-=TEXTURE_REPETITION_M_PI;angle*=rotStr;float cs=cos(angle);float si=sin(angle);return mat2(cs,si,-si,cs);}
vec3 _texRepGain3(vec3 x,float r) {float k=log(1.0-r)/log(0.5);vec3 s=2.0*step(0.5,x);vec3 m=2.0*(1.0-s);vec3 res=0.5*s+0.25*m*pow(max(vec3(0.0),s+x*m),vec3(k));return res/(res.x+res.y+res.z);}
vec4 _texRepSample(sampler2D samp,vec2 uv) {float rotStrength=vTextureRepetitionHexTilingParams.x;float fallOffContrast=vTextureRepetitionHexTilingParams.y;float expVal=vTextureRepetitionHexTilingParams.z;float r=vTextureRepetitionHexTilingParams.w;vec2 dSTdx=dFdx(uv);vec2 dSTdy=dFdy(uv);float w1,w2,w3;ivec2 vertex1,vertex2,vertex3;_texRepTriangleGrid(w1,w2,w3,vertex1,vertex2,vertex3,uv);mat2 rot1=_texRepLoadRot2x2(vertex1,rotStrength);mat2 rot2=_texRepLoadRot2x2(vertex2,rotStrength);mat2 rot3=_texRepLoadRot2x2(vertex3,rotStrength);vec2 cen1=_texRepMakeCenST(vertex1);vec2 cen2=_texRepMakeCenST(vertex2);vec2 cen3=_texRepMakeCenST(vertex3);vec2 st1=(uv-cen1)*rot1+cen1+_texRepHexHash(vec2(vertex1));vec2 st2=(uv-cen2)*rot2+cen2+_texRepHexHash(vec2(vertex2));vec2 st3=(uv-cen3)*rot3+cen3+_texRepHexHash(vec2(vertex3));vec4 c1=textureGrad(samp,st1,dSTdx*rot1,dSTdy*rot1);vec4 c2=textureGrad(samp,st2,dSTdx*rot2,dSTdy*rot2);vec4 c3=textureGrad(samp,st3,dSTdx*rot3,dSTdy*rot3);vec3 Lw=vec3(0.299,0.587,0.114);vec3 Dw=vec3(dot(c1.rgb,Lw),dot(c2.rgb,Lw),dot(c3.rgb,Lw));Dw=mix(vec3(1.0),Dw,fallOffContrast);vec3 W=Dw*pow(vec3(w1,w2,w3),vec3(expVal));W/=(W.x+W.y+W.z);if (r != 0.5) {W=_texRepGain3(W,r);}
return W.x*c1+W.y*c2+W.z*c3;}
#elif TEXTURE_REPETITION_MODE==3
vec4 _texRepSample(sampler2D samp,vec2 uv) {vec2 iuv=floor(uv);vec2 fuv=fract(uv);vec4 ofa=_texRepHash4(iuv+vec2(0.0,0.0));vec4 ofb=_texRepHash4(iuv+vec2(1.0,0.0));vec4 ofc=_texRepHash4(iuv+vec2(0.0,1.0));vec4 ofd=_texRepHash4(iuv+vec2(1.0,1.0));vec2 dx=dFdx(uv);vec2 dy=dFdy(uv);ofa.zw=sign(ofa.zw-0.5);ofb.zw=sign(ofb.zw-0.5);ofc.zw=sign(ofc.zw-0.5);ofd.zw=sign(ofd.zw-0.5);vec2 uva=uv*ofa.zw+ofa.xy; vec2 ddxa=dx*ofa.zw; vec2 ddya=dy*ofa.zw;vec2 uvb=uv*ofb.zw+ofb.xy; vec2 ddxb=dx*ofb.zw; vec2 ddyb=dy*ofb.zw;vec2 uvc=uv*ofc.zw+ofc.xy; vec2 ddxc=dx*ofc.zw; vec2 ddyc=dy*ofc.zw;vec2 uvd=uv*ofd.zw+ofd.xy; vec2 ddxd=dx*ofd.zw; vec2 ddyd=dy*ofd.zw;vec2 b=smoothstep(0.25,0.75,fuv);return mix(
mix(textureGrad(samp,uva,ddxa,ddya),textureGrad(samp,uvb,ddxb,ddyb),b.x),
mix(textureGrad(samp,uvc,ddxc,ddyc),textureGrad(samp,uvd,ddxd,ddyd),b.x),
b.y
);}
#elif TEXTURE_REPETITION_MODE==4
vec4 _texRepSample(sampler2D samp,vec2 uv) {vec2 p=floor(uv);vec2 f=fract(uv);vec2 dx=dFdx(uv);vec2 dy=dFdy(uv);vec4 va=vec4(0.0);float wt=0.0;float w2=0.0;for (int j=-1; j<=1; j++) {for (int i=-1; i<=1; i++) {vec2 g=vec2(float(i),float(j));vec4 o=_texRepHash4(p+g);vec2 r=g-f+o.xy;float d=dot(r,r);float w=exp(-5.0*d);vec4 c=textureGrad(samp,uv+o.zw,dx,dy);va+=w*c;wt+=w;w2+=w*w;}}
float mean=0.3;vec4 res=mean+(va-wt*mean)/sqrt(w2);return mix(va/wt,res,0.4);}
#endif
#if TEXTURE_REPETITION_MODE>0
#define TEXRD(s,uv) _texRepSample(s,uv)
#else
#define TEXRD(s,uv) texture2D(s,uv)
#endif
#define TEXRD_DEFINED
`;N.IncludesShadersStore[Sn]||(N.IncludesShadersStore[Sn]=kf);const Sm={name:Sn,shader:kf},vn="subSurfaceScatteringFunctions",Gf=`bool testLightingForSSS(float diffusionProfile)
{return diffusionProfile<1.;}`;N.IncludesShadersStore[vn]||(N.IncludesShadersStore[vn]=Gf);const vm={name:vn,shader:Gf},Rn="importanceSampling",Hf=`vec3 hemisphereCosSample(vec2 u) {float phi=2.*PI*u.x;float cosTheta2=1.-u.y;float cosTheta=sqrt(cosTheta2);float sinTheta=sqrt(1.-cosTheta2);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}
vec3 hemisphereImportanceSampleDggx(vec2 u,float a) {float phi=2.*PI*u.x;float cosTheta2=(1.-u.y)/(1.+(a+1.)*((a-1.)*u.y));float cosTheta=sqrt(cosTheta2);float sinTheta=sqrt(1.-cosTheta2);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}
vec3 hemisphereImportanceSampleDggxAnisotropic(vec2 Xi,float alphaTangent,float alphaBitangent)
{alphaTangent=max(alphaTangent,0.0001);alphaBitangent=max(alphaBitangent,0.0001);float phi=atan(alphaBitangent/alphaTangent*tan(2.0*3.14159265*Xi.x));if (Xi.x>0.5) phi+=3.14159265; 
float cosPhi=cos(phi);float sinPhi=sin(phi);float alpha2=(cosPhi*cosPhi)/(alphaTangent*alphaTangent) +
(sinPhi*sinPhi)/(alphaBitangent*alphaBitangent);float tanTheta2=Xi.y/(1.0-Xi.y)/alpha2;float cosTheta=1.0/sqrt(1.0+tanTheta2);float sinTheta=sqrt(max(0.0,1.0-cosTheta*cosTheta));return vec3(sinTheta*cosPhi,sinTheta*sinPhi,cosTheta);}
vec3 hemisphereImportanceSampleDCharlie(vec2 u,float a) { 
float phi=2.*PI*u.x;float sinTheta=pow(u.y,a/(2.*a+1.));float cosTheta=sqrt(1.-sinTheta*sinTheta);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}`;N.IncludesShadersStore[Rn]||(N.IncludesShadersStore[Rn]=Hf);const Rm={name:Rn,shader:Hf},Cn="pbrHelperFunctions",Xf=`#define MINIMUMVARIANCE 0.0005
#ifndef TEXRD_DEFINED
#define TEXRD(s,uv) texture2D(s,uv)
#define TEXRD_DEFINED
#endif
float convertRoughnessToAverageSlope(float roughness)
{return square(roughness)+MINIMUMVARIANCE;}
float fresnelGrazingReflectance(float reflectance0) {float reflectance90=saturate(reflectance0*25.0);return reflectance90;}
vec2 getAARoughnessFactors(vec3 normalVector) {
#ifdef SPECULARAA
vec3 nDfdx=dFdx(normalVector.xyz);vec3 nDfdy=dFdy(normalVector.xyz);float slopeSquare=max(dot(nDfdx,nDfdx),dot(nDfdy,nDfdy));float geometricRoughnessFactor=pow(saturate(slopeSquare),0.333);float geometricAlphaGFactor=sqrt(slopeSquare);geometricAlphaGFactor*=0.75;return vec2(geometricRoughnessFactor,geometricAlphaGFactor);
#else
return vec2(0.);
#endif
}
#ifdef ANISOTROPIC
#ifdef ANISOTROPIC_LEGACY
vec2 getAnisotropicRoughness(float alphaG,float anisotropy) {float alphaT=max(alphaG*(1.0+anisotropy),MINIMUMVARIANCE);float alphaB=max(alphaG*(1.0-anisotropy),MINIMUMVARIANCE);return vec2(alphaT,alphaB);}
vec3 getAnisotropicBentNormals(const vec3 T,const vec3 B,const vec3 N,const vec3 V,float anisotropy,float roughness) {vec3 anisotropicFrameDirection;if (anisotropy>=0.0) {anisotropicFrameDirection=B;} else {anisotropicFrameDirection=T;}
vec3 anisotropicFrameTangent=cross(normalize(anisotropicFrameDirection),V);vec3 anisotropicFrameNormal=cross(anisotropicFrameTangent,anisotropicFrameDirection);vec3 anisotropicNormal=normalize(mix(N,anisotropicFrameNormal,abs(anisotropy)));return anisotropicNormal;}
#elif ANISOTROPIC_OPENPBR
vec2 getAnisotropicRoughness(float alphaG,float anisotropy) {float alphaT=max(alphaG*alphaG*sqrt(2.0/(1.0+(1.0-anisotropy)*(1.0-anisotropy))),MINIMUMVARIANCE);float alphaB=max(alphaT*(1.0-anisotropy),MINIMUMVARIANCE);return vec2(alphaT,alphaB);}
#else
vec2 getAnisotropicRoughness(float alphaG,float anisotropy) {float alphaT=max(mix(alphaG,1.0,anisotropy*anisotropy),MINIMUMVARIANCE);float alphaB=max(alphaG,MINIMUMVARIANCE);return vec2(alphaT,alphaB);}
vec3 getAnisotropicBentNormals(const vec3 T,const vec3 B,const vec3 N,const vec3 V,float anisotropy,float roughness) {vec3 bentNormal=cross(B,V);bentNormal=normalize(cross(bentNormal,B));float a=square(square(1.0-anisotropy*(1.0-roughness)));bentNormal=normalize(mix(bentNormal,N,a));return bentNormal;}
#endif
#endif
#if defined(CLEARCOAT) || defined(SS_REFRACTION)
vec3 cocaLambert(vec3 alpha,float distance) {return exp(-alpha*distance);}
vec3 cocaLambert(float NdotVRefract,float NdotLRefract,vec3 alpha,float thickness) {return cocaLambert(alpha,(thickness*((NdotLRefract+NdotVRefract)/(NdotLRefract*NdotVRefract))));}
vec3 computeColorAtDistanceInMedia(vec3 color,float distance) {return -log(color)/distance;}
vec3 computeClearCoatAbsorption(float NdotVRefract,float NdotLRefract,vec3 clearCoatColor,float clearCoatThickness,float clearCoatIntensity) {vec3 clearCoatAbsorption=mix(vec3(1.0),
cocaLambert(NdotVRefract,NdotLRefract,clearCoatColor,clearCoatThickness),
clearCoatIntensity);return clearCoatAbsorption;}
#endif
#ifdef MICROSURFACEAUTOMATIC
float computeDefaultMicroSurface(float microSurface,vec3 reflectivityColor)
{const float kReflectivityNoAlphaWorkflow_SmoothnessMax=0.95;float reflectivityLuminance=getLuminance(reflectivityColor);float reflectivityLuma=sqrt(reflectivityLuminance);microSurface=reflectivityLuma*kReflectivityNoAlphaWorkflow_SmoothnessMax;return microSurface;}
#endif
`;N.IncludesShadersStore[Cn]||(N.IncludesShadersStore[Cn]=Xf);const Cm={name:Cn,shader:Xf},xn="imageProcessingFunctions",Wf=`#if defined(COLORGRADING) && !defined(COLORGRADING3D)
/** 
* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.
* sampler3dSetting.x=textureOffset (0.5/textureSize).
* sampler3dSetting.y=textureSize.
*/
#define inline
vec3 sampleTexture3D(sampler2D colorTransform,vec3 color,vec2 sampler3dSetting)
{float sliceSize=2.0*sampler3dSetting.x; 
#ifdef SAMPLER3DGREENDEPTH
float sliceContinuous=(color.g-sampler3dSetting.x)*sampler3dSetting.y;
#else
float sliceContinuous=(color.b-sampler3dSetting.x)*sampler3dSetting.y;
#endif
float sliceInteger=floor(sliceContinuous);float sliceFraction=sliceContinuous-sliceInteger;
#ifdef SAMPLER3DGREENDEPTH
vec2 sliceUV=color.rb;
#else
vec2 sliceUV=color.rg;
#endif
sliceUV.x*=sliceSize;sliceUV.x+=sliceInteger*sliceSize;sliceUV=saturate(sliceUV);vec4 slice0Color=texture2D(colorTransform,sliceUV);sliceUV.x+=sliceSize;sliceUV=saturate(sliceUV);vec4 slice1Color=texture2D(colorTransform,sliceUV);vec3 result=mix(slice0Color.rgb,slice1Color.rgb,sliceFraction);
#ifdef SAMPLER3DBGRMAP
color.rgb=result.rgb;
#else
color.rgb=result.bgr;
#endif
return color;}
#endif
#if TONEMAPPING==3
const float PBRNeutralStartCompression=0.8-0.04;const float PBRNeutralDesaturation=0.15;vec3 PBRNeutralToneMapping( vec3 color ) {float x=min(color.r,min(color.g,color.b));float offset=x<0.08 ? x-6.25*x*x : 0.04;color-=offset;float peak=max(color.r,max(color.g,color.b));if (peak<PBRNeutralStartCompression) return color;float d=1.-PBRNeutralStartCompression;float newPeak=1.-d*d/(peak+d-PBRNeutralStartCompression);color*=newPeak/peak;float g=1.-1./(PBRNeutralDesaturation*(peak-newPeak)+1.);return mix(color,newPeak*vec3(1,1,1),g);}
#endif
#if TONEMAPPING==2
const mat3 ACESInputMat=mat3(
vec3(0.59719,0.07600,0.02840),
vec3(0.35458,0.90834,0.13383),
vec3(0.04823,0.01566,0.83777)
);const mat3 ACESOutputMat=mat3(
vec3( 1.60475,-0.10208,-0.00327),
vec3(-0.53108, 1.10813,-0.07276),
vec3(-0.07367,-0.00605, 1.07602)
);vec3 RRTAndODTFit(vec3 v)
{vec3 a=v*(v+0.0245786)-0.000090537;vec3 b=v*(0.983729*v+0.4329510)+0.238081;return a/b;}
vec3 ACESFitted(vec3 color)
{color=ACESInputMat*color;color=RRTAndODTFit(color);color=ACESOutputMat*color;color=saturate(color);return color;}
#endif
#define CUSTOM_IMAGEPROCESSINGFUNCTIONS_DEFINITIONS
vec4 applyImageProcessing(vec4 result) {
#define CUSTOM_IMAGEPROCESSINGFUNCTIONS_UPDATERESULT_ATSTART
#ifdef WHITEBALANCE
result.rgb=whiteBalanceMatrix*result.rgb;result.rgb=max(result.rgb,0.0);
#endif
#ifdef EXPOSURE
result.rgb*=exposureLinear;
#endif
#ifdef VIGNETTE
vec2 viewportXY=gl_FragCoord.xy*vInverseScreenSize;viewportXY=viewportXY*2.0-1.0;vec3 vignetteXY1=vec3(viewportXY*vignetteSettings1.xy+vignetteSettings1.zw,1.0);float vignetteTerm=dot(vignetteXY1,vignetteXY1);float vignette=pow(vignetteTerm,vignetteSettings2.w);vec3 vignetteColor=vignetteSettings2.rgb;
#ifdef VIGNETTEBLENDMODEMULTIPLY
vec3 vignetteColorMultiplier=mix(vignetteColor,vec3(1,1,1),vignette);result.rgb*=vignetteColorMultiplier;
#endif
#ifdef VIGNETTEBLENDMODEOPAQUE
result.rgb=mix(vignetteColor,result.rgb,vignette);
#endif
#endif
#if TONEMAPPING==3
result.rgb=PBRNeutralToneMapping(result.rgb);
#elif TONEMAPPING==2
result.rgb=ACESFitted(result.rgb);
#elif TONEMAPPING==1
const float tonemappingCalibration=1.590579;result.rgb=1.0-exp2(-tonemappingCalibration*result.rgb);
#endif
result.rgb=toGammaSpace(result.rgb);result.rgb=saturate(result.rgb);
#ifdef CONTRAST
vec3 resultHighContrast=result.rgb*result.rgb*(3.0-2.0*result.rgb);if (contrast<1.0) {result.rgb=mix(vec3(0.5,0.5,0.5),result.rgb,contrast);} else {result.rgb=mix(result.rgb,resultHighContrast,contrast-1.0);}
result.rgb=max(result.rgb,0.);
#endif
#ifdef COLORGRADING
vec3 colorTransformInput=result.rgb*colorTransformSettings.xxx+colorTransformSettings.yyy;
#ifdef COLORGRADING3D
vec3 colorTransformOutput=texture(txColorTransform,colorTransformInput).rgb;
#else
vec3 colorTransformOutput=sampleTexture3D(txColorTransform,colorTransformInput,colorTransformSettings.yz).rgb;
#endif
result.rgb=mix(result.rgb,colorTransformOutput,colorTransformSettings.www);
#endif
#ifdef COLORCURVES
float luma=getLuminance(result.rgb);vec2 curveMix=clamp(vec2(luma*3.0-1.5,luma*-3.0+1.5),vec2(0.0),vec2(1.0));vec4 colorCurve=vCameraColorCurveNeutral+curveMix.x*vCameraColorCurvePositive-curveMix.y*vCameraColorCurveNegative;result.rgb*=colorCurve.rgb;result.rgb=mix(vec3(luma),result.rgb,colorCurve.a);
#endif
#ifdef DITHER
float rand=getRand(gl_FragCoord.xy*vInverseScreenSize);float dither=mix(-ditherIntensity,ditherIntensity,rand);result.rgb=saturate(result.rgb+vec3(dither));
#endif
#define CUSTOM_IMAGEPROCESSINGFUNCTIONS_UPDATERESULT_ATEND
return result;}`;N.IncludesShadersStore[xn]||(N.IncludesShadersStore[xn]=Wf);const xm={name:xn,shader:Wf},Mn="shadowsFragmentFunctions",zf=`#ifdef SHADOWS
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)
#else
#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)
#endif
#ifndef SHADOWFLOAT
float unpack(vec4 color)
{const vec4 bit_shift=vec4(1.0/(255.0*255.0*255.0),1.0/(255.0*255.0),1.0/255.0,1.0);return dot(color,bit_shift);}
#endif
float computeFallOff(float value,vec2 clipSpace,float frustumEdgeFalloff)
{float mask=smoothstep(1.0-frustumEdgeFalloff,1.00000012,clamp(dot(clipSpace,clipSpace),0.,1.));return mix(value,1.0,mask);}
#define inline
float computeShadowCube(vec3 worldPos,vec3 lightPosition,samplerCube shadowSampler,float darkness,vec2 depthValues)
{vec3 directionToLight=worldPos-lightPosition;float depth=length(directionToLight);depth=(depth+depthValues.x)/(depthValues.y);depth=clamp(depth,0.,1.0);directionToLight=normalize(directionToLight);directionToLight.y=-directionToLight.y;
#ifndef SHADOWFLOAT
float shadow=unpack(textureCube(shadowSampler,directionToLight));
#else
float shadow=textureCube(shadowSampler,directionToLight).x;
#endif
return depth>shadow ? darkness : 1.0;}
#define inline
float computeShadowWithPoissonSamplingCube(vec3 worldPos,vec3 lightPosition,samplerCube shadowSampler,float mapSize,float darkness,vec2 depthValues)
{vec3 directionToLight=worldPos-lightPosition;float depth=length(directionToLight);depth=(depth+depthValues.x)/(depthValues.y);depth=clamp(depth,0.,1.0);directionToLight=normalize(directionToLight);directionToLight.y=-directionToLight.y;float visibility=1.;vec3 poissonDisk[4];poissonDisk[0]=vec3(-1.0,1.0,-1.0);poissonDisk[1]=vec3(1.0,-1.0,-1.0);poissonDisk[2]=vec3(-1.0,-1.0,-1.0);poissonDisk[3]=vec3(1.0,-1.0,1.0);
#ifndef SHADOWFLOAT
if (unpack(textureCube(shadowSampler,directionToLight+poissonDisk[0]*mapSize))<depth) visibility-=0.25;if (unpack(textureCube(shadowSampler,directionToLight+poissonDisk[1]*mapSize))<depth) visibility-=0.25;if (unpack(textureCube(shadowSampler,directionToLight+poissonDisk[2]*mapSize))<depth) visibility-=0.25;if (unpack(textureCube(shadowSampler,directionToLight+poissonDisk[3]*mapSize))<depth) visibility-=0.25;
#else
if (textureCube(shadowSampler,directionToLight+poissonDisk[0]*mapSize).x<depth) visibility-=0.25;if (textureCube(shadowSampler,directionToLight+poissonDisk[1]*mapSize).x<depth) visibility-=0.25;if (textureCube(shadowSampler,directionToLight+poissonDisk[2]*mapSize).x<depth) visibility-=0.25;if (textureCube(shadowSampler,directionToLight+poissonDisk[3]*mapSize).x<depth) visibility-=0.25;
#endif
return min(1.0,visibility+darkness);}
#define inline
float computeShadowWithESMCube(vec3 worldPos,vec3 lightPosition,samplerCube shadowSampler,float darkness,float depthScale,vec2 depthValues)
{vec3 directionToLight=worldPos-lightPosition;float depth=length(directionToLight);depth=(depth+depthValues.x)/(depthValues.y);float shadowPixelDepth=clamp(depth,0.,1.0);directionToLight=normalize(directionToLight);directionToLight.y=-directionToLight.y;
#ifndef SHADOWFLOAT
float shadowMapSample=unpack(textureCube(shadowSampler,directionToLight));
#else
float shadowMapSample=textureCube(shadowSampler,directionToLight).x;
#endif
float esm=1.0-clamp(exp(min(87.,depthScale*shadowPixelDepth))*shadowMapSample,0.,1.-darkness);return esm;}
#define inline
float computeShadowWithCloseESMCube(vec3 worldPos,vec3 lightPosition,samplerCube shadowSampler,float darkness,float depthScale,vec2 depthValues)
{vec3 directionToLight=worldPos-lightPosition;float depth=length(directionToLight);depth=(depth+depthValues.x)/(depthValues.y);float shadowPixelDepth=clamp(depth,0.,1.0);directionToLight=normalize(directionToLight);directionToLight.y=-directionToLight.y;
#ifndef SHADOWFLOAT
float shadowMapSample=unpack(textureCube(shadowSampler,directionToLight));
#else
float shadowMapSample=textureCube(shadowSampler,directionToLight).x;
#endif
float esm=clamp(exp(min(87.,-depthScale*(shadowPixelDepth-shadowMapSample))),darkness,1.);return esm;}
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
#define inline
float computeShadowCSM(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArray shadowSampler,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec2 uv=0.5*clipSpace.xy+vec2(0.5);vec3 uvLayer=vec3(uv.x,uv.y,layer);float shadowPixelDepth=clamp(depthMetric,0.,1.0);
#ifndef SHADOWFLOAT
float shadow=unpack(texture2D(shadowSampler,uvLayer));
#else
float shadow=texture2D(shadowSampler,uvLayer).x;
#endif
return shadowPixelDepth>shadow ? computeFallOff(darkness,clipSpace.xy,frustumEdgeFalloff) : 1.;}
#endif
#define inline
float computeShadow(vec4 vPositionFromLight,float depthMetric,sampler2D shadowSampler,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec2 uv=0.5*clipSpace.xy+vec2(0.5);if (uv.x<0. || uv.x>1.0 || uv.y<0. || uv.y>1.0)
{return 1.0;}
else
{float shadowPixelDepth=clamp(depthMetric,0.,1.0);
#ifndef SHADOWFLOAT
float shadow=unpack(TEXTUREFUNC(shadowSampler,uv,0.));
#else
float shadow=TEXTUREFUNC(shadowSampler,uv,0.).x;
#endif
return shadowPixelDepth>shadow ? computeFallOff(darkness,clipSpace.xy,frustumEdgeFalloff) : 1.;}}
#define inline
float computeShadowWithPoissonSampling(vec4 vPositionFromLight,float depthMetric,sampler2D shadowSampler,float mapSize,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec2 uv=0.5*clipSpace.xy+vec2(0.5);if (uv.x<0. || uv.x>1.0 || uv.y<0. || uv.y>1.0)
{return 1.0;}
else
{float shadowPixelDepth=clamp(depthMetric,0.,1.0);float visibility=1.;vec2 poissonDisk[4];poissonDisk[0]=vec2(-0.94201624,-0.39906216);poissonDisk[1]=vec2(0.94558609,-0.76890725);poissonDisk[2]=vec2(-0.094184101,-0.92938870);poissonDisk[3]=vec2(0.34495938,0.29387760);
#ifndef SHADOWFLOAT
if (unpack(TEXTUREFUNC(shadowSampler,uv+poissonDisk[0]*mapSize,0.))<shadowPixelDepth) visibility-=0.25;if (unpack(TEXTUREFUNC(shadowSampler,uv+poissonDisk[1]*mapSize,0.))<shadowPixelDepth) visibility-=0.25;if (unpack(TEXTUREFUNC(shadowSampler,uv+poissonDisk[2]*mapSize,0.))<shadowPixelDepth) visibility-=0.25;if (unpack(TEXTUREFUNC(shadowSampler,uv+poissonDisk[3]*mapSize,0.))<shadowPixelDepth) visibility-=0.25;
#else
if (TEXTUREFUNC(shadowSampler,uv+poissonDisk[0]*mapSize,0.).x<shadowPixelDepth) visibility-=0.25;if (TEXTUREFUNC(shadowSampler,uv+poissonDisk[1]*mapSize,0.).x<shadowPixelDepth) visibility-=0.25;if (TEXTUREFUNC(shadowSampler,uv+poissonDisk[2]*mapSize,0.).x<shadowPixelDepth) visibility-=0.25;if (TEXTUREFUNC(shadowSampler,uv+poissonDisk[3]*mapSize,0.).x<shadowPixelDepth) visibility-=0.25;
#endif
return computeFallOff(min(1.0,visibility+darkness),clipSpace.xy,frustumEdgeFalloff);}}
#define inline
float computeShadowWithESM(vec4 vPositionFromLight,float depthMetric,sampler2D shadowSampler,float darkness,float depthScale,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec2 uv=0.5*clipSpace.xy+vec2(0.5);if (uv.x<0. || uv.x>1.0 || uv.y<0. || uv.y>1.0)
{return 1.0;}
else
{float shadowPixelDepth=clamp(depthMetric,0.,1.0);
#ifndef SHADOWFLOAT
float shadowMapSample=unpack(TEXTUREFUNC(shadowSampler,uv,0.));
#else
float shadowMapSample=TEXTUREFUNC(shadowSampler,uv,0.).x;
#endif
float esm=1.0-clamp(exp(min(87.,depthScale*shadowPixelDepth))*shadowMapSample,0.,1.-darkness);return computeFallOff(esm,clipSpace.xy,frustumEdgeFalloff);}}
#define inline
float computeShadowWithCloseESM(vec4 vPositionFromLight,float depthMetric,sampler2D shadowSampler,float darkness,float depthScale,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec2 uv=0.5*clipSpace.xy+vec2(0.5);if (uv.x<0. || uv.x>1.0 || uv.y<0. || uv.y>1.0)
{return 1.0;}
else
{float shadowPixelDepth=clamp(depthMetric,0.,1.0); 
#ifndef SHADOWFLOAT
float shadowMapSample=unpack(TEXTUREFUNC(shadowSampler,uv,0.));
#else
float shadowMapSample=TEXTUREFUNC(shadowSampler,uv,0.).x;
#endif
float esm=clamp(exp(min(87.,-depthScale*(shadowPixelDepth-shadowMapSample))),darkness,1.);return computeFallOff(esm,clipSpace.xy,frustumEdgeFalloff);}}
#ifdef IS_NDC_HALF_ZRANGE
#define ZINCLIP clipSpace.z
#else
#define ZINCLIP uvDepth.z
#endif
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
#define SMALLEST_ABOVE_ZERO 1.1754943508e-38
#define GREATEST_LESS_THAN_ONE 0.99999994
#define DISABLE_UNIFORMITY_ANALYSIS
#define inline
float computeShadowWithCSMPCF1(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArrayShadow shadowSampler,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));
#ifdef USE_REVERSE_DEPTHBUFFER
uvDepth.z=clamp(ZINCLIP,SMALLEST_ABOVE_ZERO,1.);
#else
uvDepth.z=clamp(ZINCLIP,0.,GREATEST_LESS_THAN_ONE);
#endif
vec4 uvDepthLayer=vec4(uvDepth.x,uvDepth.y,layer,uvDepth.z);float shadow=texture2D(shadowSampler,uvDepthLayer);shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}
#define inline
float computeShadowWithCSMPCF3(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArrayShadow shadowSampler,vec2 shadowMapSizeAndInverse,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));
#ifdef USE_REVERSE_DEPTHBUFFER
uvDepth.z=clamp(ZINCLIP,SMALLEST_ABOVE_ZERO,1.);
#else
uvDepth.z=clamp(ZINCLIP,0.,GREATEST_LESS_THAN_ONE);
#endif
vec2 uv=uvDepth.xy*shadowMapSizeAndInverse.x; 
uv+=0.5; 
vec2 st=fract(uv); 
vec2 base_uv=floor(uv)-0.5; 
base_uv*=shadowMapSizeAndInverse.y; 
vec2 uvw0=3.-2.*st;vec2 uvw1=1.+2.*st;vec2 u=vec2((2.-st.x)/uvw0.x-1.,st.x/uvw1.x+1.)*shadowMapSizeAndInverse.y;vec2 v=vec2((2.-st.y)/uvw0.y-1.,st.y/uvw1.y+1.)*shadowMapSizeAndInverse.y;float shadow=0.;shadow+=uvw0.x*uvw0.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[0],v[0]),layer,uvDepth.z));shadow+=uvw1.x*uvw0.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[1],v[0]),layer,uvDepth.z));shadow+=uvw0.x*uvw1.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[0],v[1]),layer,uvDepth.z));shadow+=uvw1.x*uvw1.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[1],v[1]),layer,uvDepth.z));shadow=shadow/16.;shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}
#define inline
float computeShadowWithCSMPCF5(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArrayShadow shadowSampler,vec2 shadowMapSizeAndInverse,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));
#ifdef USE_REVERSE_DEPTHBUFFER
uvDepth.z=clamp(ZINCLIP,SMALLEST_ABOVE_ZERO,1.);
#else
uvDepth.z=clamp(ZINCLIP,0.,GREATEST_LESS_THAN_ONE);
#endif
vec2 uv=uvDepth.xy*shadowMapSizeAndInverse.x; 
uv+=0.5; 
vec2 st=fract(uv); 
vec2 base_uv=floor(uv)-0.5; 
base_uv*=shadowMapSizeAndInverse.y; 
vec2 uvw0=4.-3.*st;vec2 uvw1=vec2(7.);vec2 uvw2=1.+3.*st;vec3 u=vec3((3.-2.*st.x)/uvw0.x-2.,(3.+st.x)/uvw1.x,st.x/uvw2.x+2.)*shadowMapSizeAndInverse.y;vec3 v=vec3((3.-2.*st.y)/uvw0.y-2.,(3.+st.y)/uvw1.y,st.y/uvw2.y+2.)*shadowMapSizeAndInverse.y;float shadow=0.;shadow+=uvw0.x*uvw0.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[0],v[0]),layer,uvDepth.z));shadow+=uvw1.x*uvw0.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[1],v[0]),layer,uvDepth.z));shadow+=uvw2.x*uvw0.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[2],v[0]),layer,uvDepth.z));shadow+=uvw0.x*uvw1.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[0],v[1]),layer,uvDepth.z));shadow+=uvw1.x*uvw1.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[1],v[1]),layer,uvDepth.z));shadow+=uvw2.x*uvw1.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[2],v[1]),layer,uvDepth.z));shadow+=uvw0.x*uvw2.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[0],v[2]),layer,uvDepth.z));shadow+=uvw1.x*uvw2.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[1],v[2]),layer,uvDepth.z));shadow+=uvw2.x*uvw2.y*texture2D(shadowSampler,vec4(base_uv.xy+vec2(u[2],v[2]),layer,uvDepth.z));shadow=shadow/144.;shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}
#define inline
float computeShadowWithPCF1(vec4 vPositionFromLight,float depthMetric,highp sampler2DShadow shadowSampler,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));uvDepth.z=ZINCLIP;if (depthMetric<0.0 || depthMetric>1.0 || uvDepth.x<0. || uvDepth.x>1.0 || uvDepth.y<0. || uvDepth.y>1.0) {return 1.0;} else {float shadow=TEXTUREFUNC(shadowSampler,uvDepth,0.);shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}}
#define inline
float computeShadowWithPCF3(vec4 vPositionFromLight,float depthMetric,highp sampler2DShadow shadowSampler,vec2 shadowMapSizeAndInverse,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));uvDepth.z=ZINCLIP;if (depthMetric<0.0 || depthMetric>1.0 || uvDepth.x<0. || uvDepth.x>1.0 || uvDepth.y<0. || uvDepth.y>1.0) {return 1.0;} else {vec2 uv=uvDepth.xy*shadowMapSizeAndInverse.x; 
uv+=0.5; 
vec2 st=fract(uv); 
vec2 base_uv=floor(uv)-0.5; 
base_uv*=shadowMapSizeAndInverse.y; 
vec2 uvw0=3.-2.*st;vec2 uvw1=1.+2.*st;vec2 u=vec2((2.-st.x)/uvw0.x-1.,st.x/uvw1.x+1.)*shadowMapSizeAndInverse.y;vec2 v=vec2((2.-st.y)/uvw0.y-1.,st.y/uvw1.y+1.)*shadowMapSizeAndInverse.y;float shadow=0.;shadow+=uvw0.x*uvw0.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[0],v[0]),uvDepth.z),0.);shadow+=uvw1.x*uvw0.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[1],v[0]),uvDepth.z),0.);shadow+=uvw0.x*uvw1.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[0],v[1]),uvDepth.z),0.);shadow+=uvw1.x*uvw1.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[1],v[1]),uvDepth.z),0.);shadow=shadow/16.;shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}}
#define inline
float computeShadowWithPCF5(vec4 vPositionFromLight,float depthMetric,highp sampler2DShadow shadowSampler,vec2 shadowMapSizeAndInverse,float darkness,float frustumEdgeFalloff)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));uvDepth.z=ZINCLIP;if (depthMetric<0.0 || depthMetric>1.0 || uvDepth.x<0. || uvDepth.x>1.0 || uvDepth.y<0. || uvDepth.y>1.0) {return 1.0;} else {vec2 uv=uvDepth.xy*shadowMapSizeAndInverse.x; 
uv+=0.5; 
vec2 st=fract(uv); 
vec2 base_uv=floor(uv)-0.5; 
base_uv*=shadowMapSizeAndInverse.y; 
vec2 uvw0=4.-3.*st;vec2 uvw1=vec2(7.);vec2 uvw2=1.+3.*st;vec3 u=vec3((3.-2.*st.x)/uvw0.x-2.,(3.+st.x)/uvw1.x,st.x/uvw2.x+2.)*shadowMapSizeAndInverse.y;vec3 v=vec3((3.-2.*st.y)/uvw0.y-2.,(3.+st.y)/uvw1.y,st.y/uvw2.y+2.)*shadowMapSizeAndInverse.y;float shadow=0.;shadow+=uvw0.x*uvw0.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[0],v[0]),uvDepth.z),0.);shadow+=uvw1.x*uvw0.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[1],v[0]),uvDepth.z),0.);shadow+=uvw2.x*uvw0.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[2],v[0]),uvDepth.z),0.);shadow+=uvw0.x*uvw1.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[0],v[1]),uvDepth.z),0.);shadow+=uvw1.x*uvw1.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[1],v[1]),uvDepth.z),0.);shadow+=uvw2.x*uvw1.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[2],v[1]),uvDepth.z),0.);shadow+=uvw0.x*uvw2.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[0],v[2]),uvDepth.z),0.);shadow+=uvw1.x*uvw2.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[1],v[2]),uvDepth.z),0.);shadow+=uvw2.x*uvw2.y*TEXTUREFUNC(shadowSampler,vec3(base_uv.xy+vec2(u[2],v[2]),uvDepth.z),0.);shadow=shadow/144.;shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}}
const vec3 PoissonSamplers32[64]=vec3[64](
vec3(0.06407013,0.05409927,0.),
vec3(0.7366577,0.5789394,0.),
vec3(-0.6270542,-0.5320278,0.),
vec3(-0.4096107,0.8411095,0.),
vec3(0.6849564,-0.4990818,0.),
vec3(-0.874181,-0.04579735,0.),
vec3(0.9989998,0.0009880066,0.),
vec3(-0.004920578,-0.9151649,0.),
vec3(0.1805763,0.9747483,0.),
vec3(-0.2138451,0.2635818,0.),
vec3(0.109845,0.3884785,0.),
vec3(0.06876755,-0.3581074,0.),
vec3(0.374073,-0.7661266,0.),
vec3(0.3079132,-0.1216763,0.),
vec3(-0.3794335,-0.8271583,0.),
vec3(-0.203878,-0.07715034,0.),
vec3(0.5912697,0.1469799,0.),
vec3(-0.88069,0.3031784,0.),
vec3(0.5040108,0.8283722,0.),
vec3(-0.5844124,0.5494877,0.),
vec3(0.6017799,-0.1726654,0.),
vec3(-0.5554981,0.1559997,0.),
vec3(-0.3016369,-0.3900928,0.),
vec3(-0.5550632,-0.1723762,0.),
vec3(0.925029,0.2995041,0.),
vec3(-0.2473137,0.5538505,0.),
vec3(0.9183037,-0.2862392,0.),
vec3(0.2469421,0.6718712,0.),
vec3(0.3916397,-0.4328209,0.),
vec3(-0.03576927,-0.6220032,0.),
vec3(-0.04661255,0.7995201,0.),
vec3(0.4402924,0.3640312,0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.),
vec3(0.)
);const vec3 PoissonSamplers64[64]=vec3[64](
vec3(-0.613392,0.617481,0.),
vec3(0.170019,-0.040254,0.),
vec3(-0.299417,0.791925,0.),
vec3(0.645680,0.493210,0.),
vec3(-0.651784,0.717887,0.),
vec3(0.421003,0.027070,0.),
vec3(-0.817194,-0.271096,0.),
vec3(-0.705374,-0.668203,0.),
vec3(0.977050,-0.108615,0.),
vec3(0.063326,0.142369,0.),
vec3(0.203528,0.214331,0.),
vec3(-0.667531,0.326090,0.),
vec3(-0.098422,-0.295755,0.),
vec3(-0.885922,0.215369,0.),
vec3(0.566637,0.605213,0.),
vec3(0.039766,-0.396100,0.),
vec3(0.751946,0.453352,0.),
vec3(0.078707,-0.715323,0.),
vec3(-0.075838,-0.529344,0.),
vec3(0.724479,-0.580798,0.),
vec3(0.222999,-0.215125,0.),
vec3(-0.467574,-0.405438,0.),
vec3(-0.248268,-0.814753,0.),
vec3(0.354411,-0.887570,0.),
vec3(0.175817,0.382366,0.),
vec3(0.487472,-0.063082,0.),
vec3(-0.084078,0.898312,0.),
vec3(0.488876,-0.783441,0.),
vec3(0.470016,0.217933,0.),
vec3(-0.696890,-0.549791,0.),
vec3(-0.149693,0.605762,0.),
vec3(0.034211,0.979980,0.),
vec3(0.503098,-0.308878,0.),
vec3(-0.016205,-0.872921,0.),
vec3(0.385784,-0.393902,0.),
vec3(-0.146886,-0.859249,0.),
vec3(0.643361,0.164098,0.),
vec3(0.634388,-0.049471,0.),
vec3(-0.688894,0.007843,0.),
vec3(0.464034,-0.188818,0.),
vec3(-0.440840,0.137486,0.),
vec3(0.364483,0.511704,0.),
vec3(0.034028,0.325968,0.),
vec3(0.099094,-0.308023,0.),
vec3(0.693960,-0.366253,0.),
vec3(0.678884,-0.204688,0.),
vec3(0.001801,0.780328,0.),
vec3(0.145177,-0.898984,0.),
vec3(0.062655,-0.611866,0.),
vec3(0.315226,-0.604297,0.),
vec3(-0.780145,0.486251,0.),
vec3(-0.371868,0.882138,0.),
vec3(0.200476,0.494430,0.),
vec3(-0.494552,-0.711051,0.),
vec3(0.612476,0.705252,0.),
vec3(-0.578845,-0.768792,0.),
vec3(-0.772454,-0.090976,0.),
vec3(0.504440,0.372295,0.),
vec3(0.155736,0.065157,0.),
vec3(0.391522,0.849605,0.),
vec3(-0.620106,-0.328104,0.),
vec3(0.789239,-0.419965,0.),
vec3(-0.545396,0.538133,0.),
vec3(-0.178564,-0.596057,0.)
);
#define inline
float computeShadowWithCSMPCSS(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArray depthSampler,highp sampler2DArrayShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff,int searchTapCount,int pcfTapCount,vec3[64] poissonSamplers,vec2 lightSizeUVCorrection,float depthCorrection,float penumbraDarkness)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));
#ifdef USE_REVERSE_DEPTHBUFFER
uvDepth.z=clamp(ZINCLIP,SMALLEST_ABOVE_ZERO,1.);
#else
uvDepth.z=clamp(ZINCLIP,0.,GREATEST_LESS_THAN_ONE);
#endif
vec4 uvDepthLayer=vec4(uvDepth.x,uvDepth.y,layer,uvDepth.z);float blockerDepth=0.0;float sumBlockerDepth=0.0;float numBlocker=0.0;for (int i=0; i<searchTapCount; i ++) {blockerDepth=texture2D(depthSampler,vec3(uvDepth.xy+(lightSizeUV*lightSizeUVCorrection*shadowMapSizeInverse*PoissonSamplers32[i].xy),layer)).r;if (blockerDepth<depthMetric) {sumBlockerDepth+=blockerDepth;numBlocker++;}}
float avgBlockerDepth=sumBlockerDepth/numBlocker;float AAOffset=shadowMapSizeInverse*10.;float penumbraRatio=((depthMetric-avgBlockerDepth)*depthCorrection+AAOffset);vec4 filterRadius=vec4(penumbraRatio*lightSizeUV*lightSizeUVCorrection*shadowMapSizeInverse,0.,0.);float random=getRand(vPositionFromLight.xy);float rotationAngle=random*3.1415926;vec2 rotationVector=vec2(cos(rotationAngle),sin(rotationAngle));float shadow=0.;for (int i=0; i<pcfTapCount; i++) {vec4 offset=vec4(poissonSamplers[i],0.);offset=vec4(offset.x*rotationVector.x-offset.y*rotationVector.y,offset.y*rotationVector.x+offset.x*rotationVector.y,0.,0.);shadow+=texture2D(shadowSampler,uvDepthLayer+offset*filterRadius);}
shadow/=float(pcfTapCount);shadow=mix(shadow,1.,min((depthMetric-avgBlockerDepth)*depthCorrection*penumbraDarkness,1.));shadow=mix(darkness,1.,shadow);if (numBlocker<1.0) {return 1.0;}
else
{return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}}
#define inline
float computeShadowWithPCSS(vec4 vPositionFromLight,float depthMetric,sampler2D depthSampler,highp sampler2DShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff,int searchTapCount,int pcfTapCount,vec3[64] poissonSamplers)
{vec3 clipSpace=vPositionFromLight.xyz/vPositionFromLight.w;vec3 uvDepth=vec3(0.5*clipSpace.xyz+vec3(0.5));uvDepth.z=ZINCLIP;if (depthMetric<0.0 || depthMetric>1.0 || uvDepth.x<0. || uvDepth.x>1.0 || uvDepth.y<0. || uvDepth.y>1.0) {return 1.0;} else {float blockerDepth=0.0;float sumBlockerDepth=0.0;float numBlocker=0.0;for (int i=0; i<searchTapCount; i ++) {blockerDepth=TEXTUREFUNC(depthSampler,uvDepth.xy+(lightSizeUV*shadowMapSizeInverse*PoissonSamplers32[i].xy),0.).r;if (blockerDepth<depthMetric) {sumBlockerDepth+=blockerDepth;numBlocker++;}}
if (numBlocker<1.0) {return 1.0;}
else
{float avgBlockerDepth=sumBlockerDepth/numBlocker;float AAOffset=shadowMapSizeInverse*10.;float penumbraRatio=((depthMetric-avgBlockerDepth)+AAOffset);float filterRadius=penumbraRatio*lightSizeUV*shadowMapSizeInverse;float random=getRand(vPositionFromLight.xy);float rotationAngle=random*3.1415926;vec2 rotationVector=vec2(cos(rotationAngle),sin(rotationAngle));float shadow=0.;for (int i=0; i<pcfTapCount; i++) {vec3 offset=poissonSamplers[i];offset=vec3(offset.x*rotationVector.x-offset.y*rotationVector.y,offset.y*rotationVector.x+offset.x*rotationVector.y,0.);shadow+=TEXTUREFUNC(shadowSampler,uvDepth+offset*filterRadius,0.);}
shadow/=float(pcfTapCount);shadow=mix(shadow,1.,depthMetric-avgBlockerDepth);shadow=mix(darkness,1.,shadow);return computeFallOff(shadow,clipSpace.xy,frustumEdgeFalloff);}}}
#define inline
float computeShadowWithPCSS16(vec4 vPositionFromLight,float depthMetric,sampler2D depthSampler,highp sampler2DShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff)
{return computeShadowWithPCSS(vPositionFromLight,depthMetric,depthSampler,shadowSampler,shadowMapSizeInverse,lightSizeUV,darkness,frustumEdgeFalloff,16,16,PoissonSamplers32);}
#define inline
float computeShadowWithPCSS32(vec4 vPositionFromLight,float depthMetric,sampler2D depthSampler,highp sampler2DShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff)
{return computeShadowWithPCSS(vPositionFromLight,depthMetric,depthSampler,shadowSampler,shadowMapSizeInverse,lightSizeUV,darkness,frustumEdgeFalloff,16,32,PoissonSamplers32);}
#define inline
float computeShadowWithPCSS64(vec4 vPositionFromLight,float depthMetric,sampler2D depthSampler,highp sampler2DShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff)
{return computeShadowWithPCSS(vPositionFromLight,depthMetric,depthSampler,shadowSampler,shadowMapSizeInverse,lightSizeUV,darkness,frustumEdgeFalloff,32,64,PoissonSamplers64);}
#define inline
float computeShadowWithCSMPCSS16(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArray depthSampler,highp sampler2DArrayShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff,vec2 lightSizeUVCorrection,float depthCorrection,float penumbraDarkness)
{return computeShadowWithCSMPCSS(layer,vPositionFromLight,depthMetric,depthSampler,shadowSampler,shadowMapSizeInverse,lightSizeUV,darkness,frustumEdgeFalloff,16,16,PoissonSamplers32,lightSizeUVCorrection,depthCorrection,penumbraDarkness);}
#define inline
float computeShadowWithCSMPCSS32(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArray depthSampler,highp sampler2DArrayShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff,vec2 lightSizeUVCorrection,float depthCorrection,float penumbraDarkness)
{return computeShadowWithCSMPCSS(layer,vPositionFromLight,depthMetric,depthSampler,shadowSampler,shadowMapSizeInverse,lightSizeUV,darkness,frustumEdgeFalloff,16,32,PoissonSamplers32,lightSizeUVCorrection,depthCorrection,penumbraDarkness);}
#define inline
float computeShadowWithCSMPCSS64(float layer,vec4 vPositionFromLight,float depthMetric,highp sampler2DArray depthSampler,highp sampler2DArrayShadow shadowSampler,float shadowMapSizeInverse,float lightSizeUV,float darkness,float frustumEdgeFalloff,vec2 lightSizeUVCorrection,float depthCorrection,float penumbraDarkness)
{return computeShadowWithCSMPCSS(layer,vPositionFromLight,depthMetric,depthSampler,shadowSampler,shadowMapSizeInverse,lightSizeUV,darkness,frustumEdgeFalloff,32,64,PoissonSamplers64,lightSizeUVCorrection,depthCorrection,penumbraDarkness);}
#endif
#endif
`;N.IncludesShadersStore[Mn]||(N.IncludesShadersStore[Mn]=zf);const Mm={name:Mn,shader:zf},bn="ltcHelperFunctions",Yf=`vec2 LTCUv( const in vec3 N,const in vec3 V,const in float roughness ) {const float LUTSIZE=64.0;const float LUTSCALE=( LUTSIZE-1.0 )/LUTSIZE;const float LUTBIAS=0.5/LUTSIZE;float dotNV=saturate( dot( N,V ) );vec2 uv=vec2( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}
float LTCClippedSphereFormFactor( const in vec3 f ) {float l=length( f );return max( ( l*l+f.z )/( l+1.0 ),0.0 );}
vec3 LTCEdgeVectorFormFactor( const in vec3 v1,const in vec3 v2 ) {float x=dot( v1,v2 );float y=abs( x );float a=0.8543985+( 0.4965155+0.0145206*y )*y;float b=3.4175940+( 4.1616724+y )*y;float v=a/b;float thetaSintheta=0.0;if( x>0.0 )
{thetaSintheta=v;}
else
{thetaSintheta=0.5*inversesqrt( max( 1.0-x*x,1e-7 ) )-v;}
return cross( v1,v2 )*thetaSintheta;}
vec3 LTCEvaluate( const in vec3 N,const in vec3 V,const in vec3 P,const in mat3 mInv,const in vec3 rectCoords[ 4 ] ) {vec3 v1=rectCoords[ 1 ]-rectCoords[ 0 ];vec3 v2=rectCoords[ 3 ]-rectCoords[ 0 ];vec3 lightNormal=cross( v1,v2 );if( dot( lightNormal,P-rectCoords[ 0 ] )<0.0 ) return vec3( 0.0 );vec3 T1,T2;T1=normalize( V-N*dot( V,N ) );T2=- cross( N,T1 ); 
mat3 mat=mInv*transposeMat3( mat3( T1,T2,N ) );vec3 coords[ 4 ];coords[ 0 ]=mat*( rectCoords[ 0 ]-P );coords[ 1 ]=mat*( rectCoords[ 1 ]-P );coords[ 2 ]=mat*( rectCoords[ 2 ]-P );coords[ 3 ]=mat*( rectCoords[ 3 ]-P );coords[ 0 ]=normalize( coords[ 0 ] );coords[ 1 ]=normalize( coords[ 1 ] );coords[ 2 ]=normalize( coords[ 2 ] );coords[ 3 ]=normalize( coords[ 3 ] );vec3 vectorFormFactor=vec3( 0.0 );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 0 ],coords[ 1 ] );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 1 ],coords[ 2 ] );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 2 ],coords[ 3 ] );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 3 ],coords[ 0 ] );float result=LTCClippedSphereFormFactor( vectorFormFactor );return vec3( result );}
vec3 FetchDiffuseFilteredTexture(sampler2D texLightFiltered,vec3 p1_,vec3 p2_,vec3 p3_,vec3 p4_)
{vec3 V1=p2_-p1_;vec3 V2=p4_-p1_;vec3 planeOrtho=(cross(V1,V2));float planeAreaSquared=dot(planeOrtho,planeOrtho);float planeDistxPlaneArea=dot(planeOrtho,p1_);vec3 P=planeDistxPlaneArea*planeOrtho/planeAreaSquared-p1_;float dot_V1_V2=dot(V1,V2);float inv_dot_V1_V1=1.0/dot(V1,V1);vec3 V2_=V2-V1*dot_V1_V2*inv_dot_V1_V1;vec2 Puv;Puv.y=dot(V2_,P)/dot(V2_,V2_);Puv.x=dot(V1,P)*inv_dot_V1_V1-dot_V1_V2*inv_dot_V1_V1*Puv.y ;float d=abs(planeDistxPlaneArea)/pow(planeAreaSquared,0.75);float sampleLOD=log(2048.0*d)/log(3.0);vec2 sampleUV=vec2(0.125,0.125)+(vec2(0.75)*Puv);sampleUV.x=1.0-sampleUV.x;return texture2DLodEXT(texLightFiltered,sampleUV,sampleLOD).rgb;}
vec3 LTCEvaluateWithEmission( const in vec3 N,const in vec3 V,const in vec3 P,const in mat3 mInv,const in vec3 rectCoords[ 4 ],const in sampler2D texFilteredMap ) {vec3 v1=rectCoords[ 1 ]-rectCoords[ 0 ];vec3 v2=rectCoords[ 3 ]-rectCoords[ 0 ];vec3 lightNormal=cross( v1,v2 );if( dot( lightNormal,P-rectCoords[ 0 ] )<0.0 ) return vec3( 0.0 );vec3 T1,T2;T1=normalize( V-N*dot( V,N ) );T2=- cross( N,T1 ); 
mat3 mat=mInv*transposeMat3( mat3( T1,T2,N ) );vec3 coords[ 4 ];coords[ 0 ]=mat*( rectCoords[ 0 ]-P );coords[ 1 ]=mat*( rectCoords[ 1 ]-P );coords[ 2 ]=mat*( rectCoords[ 2 ]-P );coords[ 3 ]=mat*( rectCoords[ 3 ]-P );vec3 textureLight=FetchDiffuseFilteredTexture(texFilteredMap,coords[0],coords[1],coords[2],coords[3]);coords[ 0 ]=normalize( coords[ 0 ] );coords[ 1 ]=normalize( coords[ 1 ] );coords[ 2 ]=normalize( coords[ 2 ] );coords[ 3 ]=normalize( coords[ 3 ] );vec3 vectorFormFactor=vec3( 0.0 );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 0 ],coords[ 1 ] );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 1 ],coords[ 2 ] );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 2 ],coords[ 3 ] );vectorFormFactor+=LTCEdgeVectorFormFactor( coords[ 3 ],coords[ 0 ] );float result=LTCClippedSphereFormFactor( vectorFormFactor );return vec3( result )*textureLight;}
struct areaLightData
{vec3 Diffuse;vec3 Specular;vec4 Fresnel;};
#define inline
areaLightData computeAreaLightSpecularDiffuseFresnel(const in sampler2D ltc1,const in sampler2D ltc2,const in vec3 viewDir,const in vec3 normal,const in vec3 position,const in vec3 lightPos,const in vec3 halfWidth,const in vec3 halfHeight,const in float roughness) 
{areaLightData result;vec3 rectCoords[ 4 ];rectCoords[ 0 ]=lightPos+halfWidth-halfHeight; 
rectCoords[ 1 ]=lightPos-halfWidth-halfHeight;rectCoords[ 2 ]=lightPos-halfWidth+halfHeight;rectCoords[ 3 ]=lightPos+halfWidth+halfHeight;
#ifdef SPECULARTERM
vec2 uv=LTCUv( normal,viewDir,roughness );vec4 t1=texture2D( ltc1,uv );vec4 t2=texture2D( ltc2,uv );mat3 mInv=mat3(
vec3( t1.x,0,t1.y ),
vec3( 0,1, 0 ),
vec3( t1.z,0,t1.w )
);result.Specular=LTCEvaluate( normal,viewDir,position,mInv,rectCoords );result.Fresnel=t2;
#endif
result.Diffuse=LTCEvaluate( normal,viewDir,position,mat3( 1.0 ),rectCoords );return result;}
#define inline
areaLightData computeAreaLightSpecularDiffuseFresnelWithEmission(const in sampler2D ltc1,const in sampler2D ltc2,const in sampler2D texFilteredMap,const in vec3 viewDir,const in vec3 normal,const in vec3 position,const in vec3 lightPos,const in vec3 halfWidth,const in vec3 halfHeight,const in float roughness) 
{areaLightData result;vec3 rectCoords[ 4 ];rectCoords[ 0 ]=lightPos+halfWidth-halfHeight; 
rectCoords[ 1 ]=lightPos-halfWidth-halfHeight;rectCoords[ 2 ]=lightPos-halfWidth+halfHeight;rectCoords[ 3 ]=lightPos+halfWidth+halfHeight;
#ifdef SPECULARTERM
vec2 uv=LTCUv( normal,viewDir,roughness );vec4 t1=texture2D( ltc1,uv );vec4 t2=texture2D( ltc2,uv );mat3 mInv=mat3(
vec3( t1.x,0,t1.y ),
vec3( 0,1, 0 ),
vec3( t1.z,0,t1.w )
);result.Specular=LTCEvaluateWithEmission( normal,viewDir,position,mInv,rectCoords,texFilteredMap );result.Fresnel=t2;
#endif
result.Diffuse=LTCEvaluateWithEmission( normal,viewDir,position,mat3( 1.0 ),rectCoords,texFilteredMap );return result;}`;N.IncludesShadersStore[bn]||(N.IncludesShadersStore[bn]=Yf);const bm={name:bn,shader:Yf},Dn="pbrDirectLightingSetupFunctions",Kf=`struct preLightingInfo
{vec3 lightOffset;float lightDistanceSquared;float lightDistance;float attenuation;vec3 L;vec3 H;float NdotV;float NdotLUnclamped;float NdotL;float VdotH;float LdotV;float roughness;float diffuseRoughness;vec3 surfaceAlbedo;
#ifdef IRIDESCENCE
float iridescenceIntensity;
#endif
#if defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
vec3 areaLightDiffuse;
#ifdef SPECULARTERM
vec3 areaLightSpecular;vec4 areaLightFresnel;
#endif
#endif
};preLightingInfo computePointAndSpotPreLightingInfo(vec4 lightData,vec3 V,vec3 N,vec3 posW) {preLightingInfo result;result.lightOffset=lightData.xyz-posW;result.lightDistanceSquared=dot(result.lightOffset,result.lightOffset);result.lightDistance=sqrt(result.lightDistanceSquared);result.L=normalize(result.lightOffset);result.H=normalize(V+result.L);result.VdotH=saturate(dot(V,result.H));result.NdotLUnclamped=dot(N,result.L);result.NdotL=saturateEps(result.NdotLUnclamped);result.LdotV=0.;result.roughness=0.;result.diffuseRoughness=0.;result.surfaceAlbedo=vec3(0.);return result;}
preLightingInfo computeDirectionalPreLightingInfo(vec4 lightData,vec3 V,vec3 N) {preLightingInfo result;result.lightDistance=length(-lightData.xyz);result.L=normalize(-lightData.xyz);result.H=normalize(V+result.L);result.VdotH=saturate(dot(V,result.H));result.NdotLUnclamped=dot(N,result.L);result.NdotL=saturateEps(result.NdotLUnclamped);result.LdotV=dot(result.L,V);result.roughness=0.;result.diffuseRoughness=0.;result.surfaceAlbedo=vec3(0.);return result;}
preLightingInfo computeHemisphericPreLightingInfo(vec4 lightData,vec3 V,vec3 N) {preLightingInfo result;result.NdotL=dot(N,lightData.xyz)*0.5+0.5;result.NdotL=saturateEps(result.NdotL);result.NdotLUnclamped=result.NdotL;
#ifdef SPECULARTERM
result.L=normalize(lightData.xyz);result.H=normalize(V+result.L);result.VdotH=saturate(dot(V,result.H));
#endif
result.LdotV=0.;result.roughness=0.;result.diffuseRoughness=0.;result.surfaceAlbedo=vec3(0.);return result;}
#if defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
#include<ltcHelperFunctions>
uniform sampler2D areaLightsLTC1Sampler;uniform sampler2D areaLightsLTC2Sampler;preLightingInfo computeAreaPreLightingInfo(sampler2D ltc1,sampler2D ltc2,vec3 viewDirectionW,vec3 vNormal,vec3 vPosition,vec4 lightData,vec3 halfWidth,vec3 halfHeight,float roughness )
{preLightingInfo result;result.lightOffset=lightData.xyz-vPosition;result.lightDistanceSquared=dot(result.lightOffset,result.lightOffset);result.lightDistance=sqrt(result.lightDistanceSquared);areaLightData data=computeAreaLightSpecularDiffuseFresnel(ltc1,ltc2,viewDirectionW,vNormal,vPosition,lightData.xyz,halfWidth,halfHeight,roughness);
#ifdef SPECULARTERM
result.areaLightFresnel=data.Fresnel;result.areaLightSpecular=data.Specular;
#endif
result.areaLightDiffuse=data.Diffuse;result.LdotV=0.;result.roughness=0.;result.diffuseRoughness=0.;result.surfaceAlbedo=vec3(0.);return result;}
preLightingInfo computeAreaPreLightingInfoWithTexture(sampler2D ltc1,sampler2D ltc2,sampler2D emissionTexture,vec3 viewDirectionW,vec3 vNormal,vec3 vPosition,vec4 lightData,vec3 halfWidth,vec3 halfHeight,float roughness )
{preLightingInfo result;result.lightOffset=lightData.xyz-vPosition;result.lightDistanceSquared=dot(result.lightOffset,result.lightOffset);result.lightDistance=sqrt(result.lightDistanceSquared);areaLightData data=computeAreaLightSpecularDiffuseFresnelWithEmission(ltc1,ltc2,emissionTexture,viewDirectionW,vNormal,vPosition,lightData.xyz,halfWidth,halfHeight,roughness);
#ifdef SPECULARTERM
result.areaLightFresnel=data.Fresnel;result.areaLightSpecular=data.Specular;
#endif
result.areaLightDiffuse=data.Diffuse;result.LdotV=0.;result.roughness=0.;result.diffuseRoughness=0.;result.surfaceAlbedo=vec3(0.);return result;}
#endif
`;N.IncludesShadersStore[Dn]||(N.IncludesShadersStore[Dn]=Kf);const Dm={name:Dn,shader:Kf},Nn="pbrDirectLightingFalloffFunctions",Qf=`float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)
{return max(0.,1.0-length(lightOffset)/range);}
float computeDistanceLightFalloff_Physical(float lightDistanceSquared)
{return 1.0/maxEps(lightDistanceSquared);}
float computeDistanceLightFalloff_GLTF(float lightDistanceSquared,float inverseSquaredRange)
{float lightDistanceFalloff=1.0/maxEps(lightDistanceSquared);float factor=lightDistanceSquared*inverseSquaredRange;float attenuation=saturate(1.0-factor*factor);attenuation*=attenuation;lightDistanceFalloff*=attenuation;return lightDistanceFalloff;}
float computeDistanceLightFalloff(vec3 lightOffset,float lightDistanceSquared,float range,float inverseSquaredRange)
{
#ifdef USEPHYSICALLIGHTFALLOFF
return computeDistanceLightFalloff_Physical(lightDistanceSquared);
#elif defined(USEGLTFLIGHTFALLOFF)
return computeDistanceLightFalloff_GLTF(lightDistanceSquared,inverseSquaredRange);
#else
return computeDistanceLightFalloff_Standard(lightOffset,range);
#endif
}
float computeDirectionalLightFalloff_Standard(vec3 lightDirection,vec3 directionToLightCenterW,float cosHalfAngle,float exponent)
{float falloff=0.0;float cosAngle=maxEps(dot(-lightDirection,directionToLightCenterW));if (cosAngle>=cosHalfAngle)
{falloff=max(0.,pow(cosAngle,exponent));}
return falloff;}
float computeDirectionalLightFalloff_IES(vec3 lightDirection,vec3 directionToLightCenterW,sampler2D iesLightSampler)
{float cosAngle=dot(-lightDirection,directionToLightCenterW);float angle=acos(cosAngle)/PI;return texture2D(iesLightSampler,vec2(angle,0.)).r;}
float computeDirectionalLightFalloff_Physical(vec3 lightDirection,vec3 directionToLightCenterW,float cosHalfAngle)
{const float kMinusLog2ConeAngleIntensityRatio=6.64385618977; 
float concentrationKappa=kMinusLog2ConeAngleIntensityRatio/(1.0-cosHalfAngle);vec4 lightDirectionSpreadSG=vec4(-lightDirection*concentrationKappa,-concentrationKappa);float falloff=exp2(dot(vec4(directionToLightCenterW,1.0),lightDirectionSpreadSG));return falloff;}
float computeDirectionalLightFalloff_GLTF(vec3 lightDirection,vec3 directionToLightCenterW,float lightAngleScale,float lightAngleOffset)
{float cd=dot(-lightDirection,directionToLightCenterW);float falloff=saturate(cd*lightAngleScale+lightAngleOffset);falloff*=falloff;return falloff;}
float computeDirectionalLightFalloff(vec3 lightDirection,vec3 directionToLightCenterW,float cosHalfAngle,float exponent,float lightAngleScale,float lightAngleOffset)
{
#ifdef USEPHYSICALLIGHTFALLOFF
return computeDirectionalLightFalloff_Physical(lightDirection,directionToLightCenterW,cosHalfAngle);
#elif defined(USEGLTFLIGHTFALLOFF)
return computeDirectionalLightFalloff_GLTF(lightDirection,directionToLightCenterW,lightAngleScale,lightAngleOffset);
#else
return computeDirectionalLightFalloff_Standard(lightDirection,directionToLightCenterW,cosHalfAngle,exponent);
#endif
}`;N.IncludesShadersStore[Nn]||(N.IncludesShadersStore[Nn]=Qf);const Nm={name:Nn,shader:Qf},yn="hdrFilteringFunctions",qf=`#if NUM_SAMPLES
#if NUM_SAMPLES>0
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
precision highp int;float radicalInverse_VdC(uint bits)
{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<<4u) | ((bits & 0xF0F0F0F0u)>>4u);bits=((bits & 0x00FF00FFu)<<8u) | ((bits & 0xFF00FF00u)>>8u);return float(bits)*2.3283064365386963e-10; }
vec2 hammersley(uint i,uint N)
{return vec2(float(i)/float(N),radicalInverse_VdC(i));}
#else
float vanDerCorpus(int n,int base)
{float invBase=1.0/float(base);float denom =1.0;float result =0.0;for(int i=0; i<32; ++i)
{if(n>0)
{denom =mod(float(n),2.0);result+=denom*invBase;invBase=invBase/2.0;n =int(float(n)/2.0);}}
return result;}
vec2 hammersley(int i,int N)
{return vec2(float(i)/float(N),vanDerCorpus(i,2));}
#endif
float log4(float x) {return log2(x)/2.;}
vec3 uv_to_normal(vec2 uv) {vec3 N;vec2 uvRange=uv;float theta=uvRange.x*2.*PI;float phi=uvRange.y*PI;float sinPhi=sin(phi);N.x=cos(theta)*sinPhi;N.z=sin(theta)*sinPhi;N.y=cos(phi);return N;}
const float NUM_SAMPLES_FLOAT=float(NUM_SAMPLES);const float NUM_SAMPLES_FLOAT_INVERSED=1./NUM_SAMPLES_FLOAT;const float K=4.;
#define inline
vec3 irradiance(
#ifdef CUSTOM_IRRADIANCE_FILTERING_INPUT
CUSTOM_IRRADIANCE_FILTERING_INPUT
#else
samplerCube inputTexture,
#endif
vec3 inputN,vec2 filteringInfo,
float diffuseRoughness,
vec3 surfaceAlbedo,
vec3 inputV
#if IBL_CDF_FILTERING
,sampler2D icdfSampler
#endif
)
{vec3 n=normalize(inputN);vec3 result=vec3(0.);
#ifndef IBL_CDF_FILTERING
vec3 tangent=abs(n.z)<0.999 ? vec3(0.,0.,1.) : vec3(1.,0.,0.);tangent=normalize(cross(tangent,n));vec3 bitangent=cross(n,tangent);mat3 tbn=mat3(tangent,bitangent,n);mat3 tbnInverse=mat3(tangent.x,bitangent.x,n.x,tangent.y,bitangent.y,n.y,tangent.z,bitangent.z,n.z);
#endif
float maxLevel=filteringInfo.y;float dim0=filteringInfo.x;float omegaP=(4.*PI)/(6.*dim0*dim0);vec3 clampedAlbedo=clamp(surfaceAlbedo,vec3(0.1),vec3(1.0));
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
for(uint i=0u; i<NUM_SAMPLES; ++i)
#else
for(int i=0; i<NUM_SAMPLES; ++i)
#endif
{vec2 Xi=hammersley(i,NUM_SAMPLES);
#if IBL_CDF_FILTERING
vec2 T;T.x=texture2D(icdfSampler,vec2(Xi.x,0.)).x;T.y=texture2D(icdfSampler,vec2(T.x,Xi.y)).y;
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
vec2 icdfSize=vec2(textureSize(icdfSampler,0));T=(min(floor(T*icdfSize),icdfSize-1.0)+0.5)/icdfSize;
#endif
vec3 Ls=uv_to_normal(vec2(1.0-fract(T.x+0.25),T.y));float NoL=dot(n,Ls);float NoV=dot(n,inputV);
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
float LoV=dot (Ls,inputV);
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_BURLEY
vec3 H=(inputV+Ls)*0.5;float VoH=dot(inputV,H);
#endif
#else
vec3 Ls=hemisphereCosSample(Xi);Ls=normalize(Ls);float NoL=Ls.z; 
vec3 V=tbnInverse*inputV;float NoV=V.z; 
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
float LoV=dot (Ls,V);
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_BURLEY
vec3 H=(V+Ls)*0.5;float VoH=dot(V,H);
#endif
#endif
if (NoL>0.) {
#if IBL_CDF_FILTERING
float pdf=texture2D(icdfSampler,T).z;vec3 c=textureCubeLodEXT(inputTexture,Ls,0.).rgb;
#else
float pdf_inversed=PI/NoL;float omegaS=NUM_SAMPLES_FLOAT_INVERSED*pdf_inversed;float l=log4(omegaS)-log4(omegaP)+log4(K);float mipLevel=clamp(l,0.,maxLevel);
#ifdef CUSTOM_IRRADIANCE_FILTERING_FUNCTION
CUSTOM_IRRADIANCE_FILTERING_FUNCTION
#else
vec3 c=textureCubeLodEXT(inputTexture,tbn*Ls,mipLevel).rgb;
#endif
#endif
#if GAMMA_INPUT
c=toLinearSpace(c);
#endif
vec3 diffuseRoughnessTerm=vec3(1.0);
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
diffuseRoughnessTerm=diffuseBRDF_EON(clampedAlbedo,diffuseRoughness,NoL,NoV,LoV)*PI;
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_BURLEY
diffuseRoughnessTerm=vec3(diffuseBRDF_Burley(NoL,NoV,VoH,diffuseRoughness)*PI);
#endif
#if IBL_CDF_FILTERING
vec3 light=pdf<1e-6 ? vec3(0.0) : vec3(1.0)/vec3(pdf)*c;result+=NoL*diffuseRoughnessTerm*light;
#else
result+=c*diffuseRoughnessTerm;
#endif
}}
result=result*NUM_SAMPLES_FLOAT_INVERSED;
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
result=result/clampedAlbedo;
#endif
return result;}
#define inline
vec3 radiance(float alphaG,samplerCube inputTexture,vec3 inputN,vec2 filteringInfo)
{vec3 n=normalize(inputN);vec3 c=textureCubeLodEXT(inputTexture,n,0.).rgb; 
if (alphaG==0.) {
#if GAMMA_INPUT
c=toLinearSpace(c);
#endif
return c;} else {vec3 result=vec3(0.);vec3 tangent=abs(n.z)<0.999 ? vec3(0.,0.,1.) : vec3(1.,0.,0.);tangent=normalize(cross(tangent,n));vec3 bitangent=cross(n,tangent);mat3 tbn=mat3(tangent,bitangent,n);float maxLevel=filteringInfo.y;float dim0=filteringInfo.x;float omegaP=(4.*PI)/(6.*dim0*dim0);float weight=0.;
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
for(uint i=0u; i<NUM_SAMPLES; ++i)
#else
for(int i=0; i<NUM_SAMPLES; ++i)
#endif
{vec2 Xi=hammersley(i,NUM_SAMPLES);vec3 H=hemisphereImportanceSampleDggx(Xi,alphaG);float NoV=1.;float NoH=H.z;float NoH2=H.z*H.z;float NoL=2.*NoH2-1.;vec3 L=vec3(2.*NoH*H.x,2.*NoH*H.y,NoL);L=normalize(L);if (NoL>0.) {float pdf_inversed=4./normalDistributionFunction_TrowbridgeReitzGGX(NoH,alphaG);float omegaS=NUM_SAMPLES_FLOAT_INVERSED*pdf_inversed;float l=log4(omegaS)-log4(omegaP)+log4(K);float mipLevel=clamp(float(l),0.0,maxLevel);weight+=NoL;vec3 c=textureCubeLodEXT(inputTexture,tbn*L,mipLevel).rgb;
#if GAMMA_INPUT
c=toLinearSpace(c);
#endif
result+=c*NoL;}}
result=result/weight;return result;}}
#ifdef ANISOTROPIC
#define inline
vec3 radianceAnisotropic(
float alphaTangent, 
float alphaBitangent, 
samplerCube inputTexture,
vec3 inputView, 
vec3 inputTangent, 
vec3 inputBitangent, 
vec3 inputNormal, 
vec2 filteringInfo,
vec2 noiseInput, 
bool isRefraction,
float ior 
)
{vec3 V=inputView;vec3 N=inputNormal;vec3 T=inputTangent;vec3 B=inputBitangent;vec3 result=vec3(0.);float maxLevel=filteringInfo.y;float dim0=filteringInfo.x;float clampedAlphaT=max(alphaTangent,MINIMUMVARIANCE);float clampedAlphaB=max(alphaBitangent,MINIMUMVARIANCE);float effectiveDim=dim0*sqrt(clampedAlphaT*clampedAlphaB);float omegaP=(4.*PI)/(6.*effectiveDim*effectiveDim);const float noiseScale=clamp(log2(float(NUM_SAMPLES))/12.0,0.0,1.0);float weight=0.;
#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)
for(uint i=0u; i<NUM_SAMPLES; ++i)
#else
for(int i=0; i<NUM_SAMPLES; ++i)
#endif
{vec2 Xi=hammersley(i,NUM_SAMPLES);Xi=fract(Xi+noiseInput*mix(0.5,0.015,noiseScale)); 
vec3 H_tangent=hemisphereImportanceSampleDggxAnisotropic(Xi,clampedAlphaT,clampedAlphaB);vec3 H=normalize(H_tangent.x*T+H_tangent.y*B+H_tangent.z*N);vec3 L;if (isRefraction) {L=refract(-V,H,1.0/ior);} else {L=reflect(-V,H);}
float NoH=max(dot(N,H),0.001);float VoH=max(dot(V,H),0.001);float NoL=max(dot(N,L),0.001);if (NoL>0.) {float pdf_inversed=4./normalDistributionFunction_BurleyGGX_Anisotropic(
H_tangent.z,H_tangent.x,H_tangent.y,vec2(clampedAlphaT,clampedAlphaB)
);float omegaS=NUM_SAMPLES_FLOAT_INVERSED*pdf_inversed;float l=log4(omegaS)-log4(omegaP)+log4(K);float mipLevel=clamp(float(l),0.0,maxLevel);weight+=NoL;vec3 c=textureCubeLodEXT(inputTexture,L,mipLevel).rgb;
#if GAMMA_INPUT
c=toLinearSpace(c);
#endif
result+=c*NoL;}}
result=result/weight;return result;}
#endif
#endif
#endif
`;N.IncludesShadersStore[yn]||(N.IncludesShadersStore[yn]=qf);const ym={name:yn,shader:qf},On="pbrDirectLightingFunctions",jf=`#define CLEARCOATREFLECTANCE90 1.0
struct lightingInfo
{vec3 diffuse;
#ifdef SS_TRANSLUCENCY
vec3 diffuseTransmission;
#endif
#ifdef SPECULARTERM
vec3 specular;
#endif
#ifdef CLEARCOAT
vec4 clearCoat;
#endif
#ifdef SHEEN
vec3 sheen;
#endif
};float adjustRoughnessFromLightProperties(float roughness,float lightRadius,float lightDistance) {
#if defined(USEPHYSICALLIGHTFALLOFF) || defined(USEGLTFLIGHTFALLOFF)
float lightRoughness=lightRadius/lightDistance;float totalRoughness=saturate(lightRoughness+roughness);return totalRoughness;
#else
return roughness;
#endif
}
vec3 computeHemisphericDiffuseLighting(preLightingInfo info,vec3 lightColor,vec3 groundColor) {return mix(groundColor,lightColor,info.NdotL);}
#if defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
vec3 computeAreaDiffuseLighting(preLightingInfo info,vec3 lightColor) {return info.areaLightDiffuse*lightColor;}
#endif
vec3 computeDiffuseLighting(preLightingInfo info,vec3 lightColor) {vec3 diffuseTerm=vec3(1.0/PI);
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_LEGACY
diffuseTerm=vec3(diffuseBRDF_Burley(info.NdotL,info.NdotV,info.VdotH,info.roughness));
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_BURLEY
diffuseTerm=vec3(diffuseBRDF_Burley(info.NdotL,info.NdotV,info.VdotH,info.diffuseRoughness));
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
vec3 clampedAlbedo=clamp(info.surfaceAlbedo,vec3(0.1),vec3(1.0));diffuseTerm=diffuseBRDF_EON(clampedAlbedo,info.diffuseRoughness,info.NdotL,info.NdotV,info.LdotV);diffuseTerm/=clampedAlbedo;
#endif
return diffuseTerm*info.attenuation*info.NdotL*lightColor;}
#define inline
vec3 computeProjectionTextureDiffuseLighting(sampler2D projectionLightSampler,mat4 textureProjectionMatrix,vec3 posW){vec4 strq=textureProjectionMatrix*vec4(posW,1.0);strq/=strq.w;vec3 textureColor=texture2D(projectionLightSampler,strq.xy).rgb;return toLinearSpace(textureColor);}
#ifdef SS_TRANSLUCENCY
vec3 computeDiffuseTransmittedLighting(preLightingInfo info,vec3 lightColor,vec3 transmittance) {vec3 transmittanceNdotL=vec3(0.);float NdotL=absEps(info.NdotLUnclamped);
#ifndef SS_TRANSLUCENCY_LEGACY
if (info.NdotLUnclamped<0.0) {
#endif
float wrapNdotL=computeWrappedDiffuseNdotL(NdotL,0.02);float trAdapt=step(0.,info.NdotLUnclamped);transmittanceNdotL=mix(transmittance*wrapNdotL,vec3(wrapNdotL),trAdapt);
#ifndef SS_TRANSLUCENCY_LEGACY
}
vec3 diffuseTerm=vec3(1.0/PI);
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_LEGACY
diffuseTerm=vec3(diffuseBRDF_Burley(info.NdotL,info.NdotV,info.VdotH,info.roughness));
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_BURLEY
diffuseTerm=vec3(diffuseBRDF_Burley(info.NdotL,info.NdotV,info.VdotH,info.diffuseRoughness));
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
vec3 clampedAlbedo=clamp(info.surfaceAlbedo,vec3(0.1),vec3(1.0));diffuseTerm=diffuseBRDF_EON(clampedAlbedo,info.diffuseRoughness,info.NdotL,info.NdotV,info.LdotV);diffuseTerm/=clampedAlbedo;
#endif
#else
float diffuseTerm=diffuseBRDF_Burley(NdotL,info.NdotV,info.VdotH,info.roughness);
#endif
return diffuseTerm*transmittanceNdotL*info.attenuation*lightColor;}
#endif
#ifdef SPECULARTERM
vec3 computeSpecularLighting(preLightingInfo info,vec3 N,vec3 reflectance0,vec3 fresnel,float geometricRoughnessFactor,vec3 lightColor) {float NdotH=saturateEps(dot(N,info.H));float roughness=max(info.roughness,geometricRoughnessFactor);float alphaG=convertRoughnessToAverageSlope(roughness);
#ifdef IRIDESCENCE
fresnel=mix(fresnel,reflectance0,info.iridescenceIntensity);
#endif
float distribution=normalDistributionFunction_TrowbridgeReitzGGX(NdotH,alphaG);
#ifdef BRDF_V_HEIGHT_CORRELATED
float smithVisibility=smithVisibility_GGXCorrelated(info.NdotL,info.NdotV,alphaG);
#else
float smithVisibility=smithVisibility_TrowbridgeReitzGGXFast(info.NdotL,info.NdotV,alphaG);
#endif
vec3 specTerm=fresnel*distribution*smithVisibility;return specTerm*info.attenuation*info.NdotL*lightColor;}
#if defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
vec3 computeAreaSpecularLighting(preLightingInfo info,vec3 specularColor,vec3 reflectance0,vec3 reflectance90) {vec3 fresnel=specularColor*info.areaLightFresnel.x*reflectance0+( vec3( 1.0 )-specularColor )*info.areaLightFresnel.y*reflectance90;return specularColor*fresnel*info.areaLightSpecular;}
vec3 computeOpenPBRAreaSpecularLighting(preLightingInfo info,vec3 lightColor,vec3 reflectance0,vec3 reflectance90) {vec3 fresnel=reflectance0*info.areaLightFresnel.x+(reflectance90-reflectance0)*info.areaLightFresnel.y;return lightColor*fresnel*info.areaLightSpecular;}
#if CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR
vec3 computeOpenPBRAreaConductorSpecularLighting(preLightingInfo info,vec3 lightColor,vec3 reflectance0,vec3 edgeTint) {vec3 b=getF82B(reflectance0,edgeTint);float normalizedSchlickMoment=clamp(info.areaLightFresnel.y/max(info.areaLightFresnel.x,Epsilon),0.0,1.0);float representativeOneMinusCosTheta=pow(normalizedSchlickMoment,0.2);float f82DipMoment=info.areaLightFresnel.y*representativeOneMinusCosTheta*(1.0-representativeOneMinusCosTheta);vec3 fresnel=reflectance0*info.areaLightFresnel.x+(vec3(1.0)-reflectance0)*info.areaLightFresnel.y-b*f82DipMoment;return lightColor*clamp(fresnel,vec3(0.0),vec3(info.areaLightFresnel.x))*info.areaLightSpecular;}
#endif
float computeOpenPBRAreaFresnel(preLightingInfo info,float reflectance0,float reflectance90) {return reflectance0*info.areaLightFresnel.x+(reflectance90-reflectance0)*info.areaLightFresnel.y;}
#endif
#endif
#ifdef FUZZ
float evalFuzz(vec3 L,float NdotL,float NdotV,vec3 T,vec3 B,vec3 ltcLut)
{if (NdotL<=0.0 || NdotV<=0.0)
return 0.0;mat3 M=mat3(
vec3(ltcLut.r,0.0,0.0),
vec3(ltcLut.g,1.0,0.0),
vec3(0.0,0.0,1.0)
);vec3 Llocal=vec3(dot(L,T),dot(L,B),NdotL);vec3 Lwarp=normalize(M*Llocal);float cosThetaWarp=max(Lwarp.z,0.0);return cosThetaWarp*NdotL;}
#endif
#if defined(ANISOTROPIC) && defined(ANISOTROPIC_OPENPBR)
vec3 computeAnisotropicSpecularLighting(preLightingInfo info,vec3 V,vec3 N,vec3 T,vec3 B,float anisotropy,float geometricRoughnessFactor,vec3 lightColor) {float NdotH=saturateEps(dot(N,info.H));float TdotH=dot(T,info.H);float BdotH=dot(B,info.H);float TdotV=dot(T,V);float BdotV=dot(B,V);float TdotL=dot(T,info.L);float BdotL=dot(B,info.L);float alphaG=convertRoughnessToAverageSlope(info.roughness);vec2 alphaTB=getAnisotropicRoughness(alphaG,anisotropy);float distribution=normalDistributionFunction_BurleyGGX_Anisotropic(NdotH,TdotH,BdotH,alphaTB);float smithVisibility=smithVisibility_GGXCorrelated_Anisotropic(info.NdotL,info.NdotV,TdotV,BdotV,TdotL,BdotL,alphaTB);vec3 specTerm=vec3(distribution*smithVisibility);return specTerm*info.attenuation*info.NdotL*lightColor;}
#elif defined(ANISOTROPIC)
vec3 computeAnisotropicSpecularLighting(preLightingInfo info,vec3 V,vec3 N,vec3 T,vec3 B,float anisotropy,vec3 reflectance0,vec3 reflectance90,float geometricRoughnessFactor,vec3 lightColor) {float NdotH=saturateEps(dot(N,info.H));float TdotH=dot(T,info.H);float BdotH=dot(B,info.H);float TdotV=dot(T,V);float BdotV=dot(B,V);float TdotL=dot(T,info.L);float BdotL=dot(B,info.L);float alphaG=convertRoughnessToAverageSlope(info.roughness);vec2 alphaTB=getAnisotropicRoughness(alphaG,anisotropy);alphaTB=max(alphaTB,square(geometricRoughnessFactor));vec3 fresnel=fresnelSchlickGGX(info.VdotH,reflectance0,reflectance90);
#ifdef IRIDESCENCE
fresnel=mix(fresnel,reflectance0,info.iridescenceIntensity);
#endif
float distribution=normalDistributionFunction_BurleyGGX_Anisotropic(NdotH,TdotH,BdotH,alphaTB);float smithVisibility=smithVisibility_GGXCorrelated_Anisotropic(info.NdotL,info.NdotV,TdotV,BdotV,TdotL,BdotL,alphaTB);vec3 specTerm=fresnel*distribution*smithVisibility;return specTerm*info.attenuation*info.NdotL*lightColor;}
#endif
#ifdef CLEARCOAT
vec4 computeClearCoatLighting(preLightingInfo info,vec3 Ncc,float geometricRoughnessFactor,float clearCoatIntensity,vec3 lightColor) {float NccdotL=saturateEps(dot(Ncc,info.L));float NccdotH=saturateEps(dot(Ncc,info.H));float clearCoatRoughness=max(info.roughness,geometricRoughnessFactor);float alphaG=convertRoughnessToAverageSlope(clearCoatRoughness);float fresnel=fresnelSchlickGGX(info.VdotH,vClearCoatRefractionParams.x,CLEARCOATREFLECTANCE90);fresnel*=clearCoatIntensity;float distribution=normalDistributionFunction_TrowbridgeReitzGGX(NccdotH,alphaG);float kelemenVisibility=visibility_Kelemen(info.VdotH);float clearCoatTerm=fresnel*distribution*kelemenVisibility;return vec4(
clearCoatTerm*info.attenuation*NccdotL*lightColor,
1.0-fresnel
);}
vec3 computeClearCoatLightingAbsorption(float NdotVRefract,vec3 L,vec3 Ncc,vec3 clearCoatColor,float clearCoatThickness,float clearCoatIntensity) {vec3 LRefract=-refract(L,Ncc,vClearCoatRefractionParams.y);float NdotLRefract=saturateEps(dot(Ncc,LRefract));vec3 absorption=computeClearCoatAbsorption(NdotVRefract,NdotLRefract,clearCoatColor,clearCoatThickness,clearCoatIntensity);return absorption;}
#endif
#ifdef SHEEN
vec3 computeSheenLighting(preLightingInfo info,vec3 N,vec3 reflectance0,vec3 reflectance90,float geometricRoughnessFactor,vec3 lightColor) {float NdotH=saturateEps(dot(N,info.H));float roughness=max(info.roughness,geometricRoughnessFactor);float alphaG=convertRoughnessToAverageSlope(roughness);float fresnel=1.;float distribution=normalDistributionFunction_CharlieSheen(NdotH,alphaG);/*#ifdef SHEEN_SOFTER
float visibility=visibility_CharlieSheen(info.NdotL,info.NdotV,alphaG);
#else */
float visibility=visibility_Ashikhmin(info.NdotL,info.NdotV);/* #endif */
float sheenTerm=fresnel*distribution*visibility;return sheenTerm*info.attenuation*info.NdotL*lightColor;}
#endif
`;N.IncludesShadersStore[On]||(N.IncludesShadersStore[On]=jf);const Om={name:On,shader:jf},Ln="pbrBlockNormalGeometric",Zf=`vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);
#ifdef NORMAL
vec3 normalW=normalize(vNormalW);
#else
vec3 normalW=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;
#endif
vec3 geometricNormalW=normalW;
#if defined(TWOSIDEDLIGHTING) && defined(NORMAL)
geometricNormalW=gl_FrontFacing ? geometricNormalW : -geometricNormalW;
#endif
`;N.IncludesShadersStore[Ln]||(N.IncludesShadersStore[Ln]=Zf);const Lm={name:Ln,shader:Zf},Pn="depthPrePass",Jf=`#ifdef DEPTHPREPASS
gl_FragColor=vec4(0.,0.,0.,1.0);return;
#endif
`;N.IncludesShadersStore[Pn]||(N.IncludesShadersStore[Pn]=Jf);const Pm={name:Pn,shader:Jf},Fn="pbrBlockImageProcessing",$f=`#if defined(IMAGEPROCESSINGPOSTPROCESS) || defined(SS_SCATTERING)
#if !defined(SKIPFINALCOLORCLAMP)
finalColor.rgb=clamp(finalColor.rgb,0.,30.0);
#endif
#else
finalColor=applyImageProcessing(finalColor);
#endif
finalColor.a*=visibility;
#ifdef PREMULTIPLYALPHA
finalColor.rgb*=finalColor.a;
#endif
`;N.IncludesShadersStore[Fn]||(N.IncludesShadersStore[Fn]=$f);const Fm={name:Fn,shader:$f},Bn="oitFragment",eu=`#ifdef ORDER_INDEPENDENT_TRANSPARENCY
float fragDepth=gl_FragCoord.z; 
#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS
uint halfFloat=packHalf2x16(vec2(fragDepth));vec2 full=unpackHalf2x16(halfFloat);fragDepth=full.x;
#endif
ivec2 fragCoord=ivec2(gl_FragCoord.xy);vec2 lastDepth=texelFetch(oitDepthSampler,fragCoord,0).rg;vec4 lastFrontColor=texelFetch(oitFrontColorSampler,fragCoord,0);depth.rg=vec2(-MAX_DEPTH);frontColor=lastFrontColor;backColor=vec4(0.0);
#ifdef USE_REVERSE_DEPTHBUFFER
float furthestDepth=-lastDepth.x;float nearestDepth=lastDepth.y;
#else
float nearestDepth=-lastDepth.x;float furthestDepth=lastDepth.y;
#endif
float alphaMultiplier=1.0-lastFrontColor.a;
#ifdef USE_REVERSE_DEPTHBUFFER
if (fragDepth>nearestDepth || fragDepth<furthestDepth) {
#else
if (fragDepth<nearestDepth || fragDepth>furthestDepth) {
#endif
return;}
#ifdef USE_REVERSE_DEPTHBUFFER
if (fragDepth<nearestDepth && fragDepth>furthestDepth) {
#else
if (fragDepth>nearestDepth && fragDepth<furthestDepth) {
#endif
depth.rg=vec2(-fragDepth,fragDepth);return;}
#endif
`;N.IncludesShadersStore[Bn]||(N.IncludesShadersStore[Bn]=eu);const Bm={name:Bn,shader:eu},Un="pbrDebug",tu=`#if DEBUGMODE>0
if (vClipSpacePosition.x/vClipSpacePosition.w>=vDebugMode.x) {
#if DEBUGMODE==1
gl_FragColor.rgb=vPositionW.rgb;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==2 && defined(NORMAL)
gl_FragColor.rgb=vNormalW.rgb;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==3 && defined(BUMP) || DEBUGMODE==3 && defined(PARALLAX) || DEBUGMODE==3 && defined(ANISOTROPIC)
gl_FragColor.rgb=TBN[0];
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==4 && defined(BUMP) || DEBUGMODE==4 && defined(PARALLAX) || DEBUGMODE==4 && defined(ANISOTROPIC)
gl_FragColor.rgb=TBN[1];
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==5
gl_FragColor.rgb=normalW;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==6 && defined(MAINUV1)
gl_FragColor.rgb=vec3(vMainUV1,0.0);
#elif DEBUGMODE==7 && defined(MAINUV2)
gl_FragColor.rgb=vec3(vMainUV2,0.0);
#elif DEBUGMODE==8 && defined(CLEARCOAT) && defined(CLEARCOAT_BUMP)
gl_FragColor.rgb=clearcoatOut.TBNClearCoat[0];
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==9 && defined(CLEARCOAT) && defined(CLEARCOAT_BUMP)
gl_FragColor.rgb=clearcoatOut.TBNClearCoat[1];
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==10 && defined(CLEARCOAT)
gl_FragColor.rgb=clearcoatOut.clearCoatNormalW;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==11 && defined(ANISOTROPIC)
gl_FragColor.rgb=anisotropicOut.anisotropicNormal;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==12 && defined(ANISOTROPIC)
gl_FragColor.rgb=anisotropicOut.anisotropicTangent;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==13 && defined(ANISOTROPIC)
gl_FragColor.rgb=anisotropicOut.anisotropicBitangent;
#define DEBUGMODE_NORMALIZE
#elif DEBUGMODE==20 && defined(ALBEDO)
gl_FragColor.rgb=albedoTexture.rgb;
#ifndef GAMMAALBEDO
#define DEBUGMODE_GAMMA
#endif
#elif DEBUGMODE==21 && defined(AMBIENT)
gl_FragColor.rgb=aoOut.ambientOcclusionColorMap.rgb;
#elif DEBUGMODE==22 && defined(OPACITY)
gl_FragColor.rgb=opacityMap.rgb;
#elif DEBUGMODE==23 && defined(EMISSIVE)
gl_FragColor.rgb=emissiveColorTex.rgb;
#ifndef GAMMAEMISSIVE
#define DEBUGMODE_GAMMA
#endif
#elif DEBUGMODE==24 && defined(LIGHTMAP)
gl_FragColor.rgb=lightmapColor.rgb;
#ifndef GAMMALIGHTMAP
#define DEBUGMODE_GAMMA
#endif
#elif DEBUGMODE==25 && defined(REFLECTIVITY) && defined(METALLICWORKFLOW)
gl_FragColor.rgb=reflectivityOut.surfaceMetallicColorMap.rgb;
#elif DEBUGMODE==26 && defined(REFLECTIVITY) && !defined(METALLICWORKFLOW)
gl_FragColor.rgb=reflectivityOut.surfaceReflectivityColorMap.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==27 && defined(CLEARCOAT) && defined(CLEARCOAT_TEXTURE)
gl_FragColor.rgb=vec3(clearcoatOut.clearCoatMapData.rg,0.0);
#elif DEBUGMODE==28 && defined(CLEARCOAT) && defined(CLEARCOAT_TINT) && defined(CLEARCOAT_TINT_TEXTURE)
gl_FragColor.rgb=clearcoatOut.clearCoatTintMapData.rgb;
#elif DEBUGMODE==29 && defined(SHEEN) && defined(SHEEN_TEXTURE)
gl_FragColor.rgb=sheenOut.sheenMapData.rgb;
#elif DEBUGMODE==30 && defined(ANISOTROPIC) && defined(ANISOTROPIC_TEXTURE)
gl_FragColor.rgb=anisotropicOut.anisotropyMapData.rgb;
#elif DEBUGMODE==31 && defined(SUBSURFACE) && defined(SS_THICKNESSANDMASK_TEXTURE)
gl_FragColor.rgb=subSurfaceOut.thicknessMap.rgb;
#elif DEBUGMODE==32 && defined(BUMP)
gl_FragColor.rgb=texture2D(bumpSampler,vBumpUV).rgb;
#elif DEBUGMODE==40 && defined(SS_REFRACTION)
gl_FragColor.rgb=subSurfaceOut.environmentRefraction.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==41 && defined(REFLECTION)
gl_FragColor.rgb=reflectionOut.environmentRadiance.rgb;
#ifndef GAMMAREFLECTION
#define DEBUGMODE_GAMMA
#endif
#elif DEBUGMODE==42 && defined(CLEARCOAT) && defined(REFLECTION)
gl_FragColor.rgb=clearcoatOut.environmentClearCoatRadiance.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==50
gl_FragColor.rgb=diffuseBase.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==51 && defined(SPECULARTERM)
gl_FragColor.rgb=specularBase.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==52 && defined(CLEARCOAT)
gl_FragColor.rgb=clearCoatBase.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==53 && defined(SHEEN)
gl_FragColor.rgb=sheenBase.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==54 && defined(REFLECTION)
gl_FragColor.rgb=reflectionOut.environmentIrradiance.rgb;
#ifndef GAMMAREFLECTION
#define DEBUGMODE_GAMMA
#endif
#elif DEBUGMODE==60
gl_FragColor.rgb=surfaceAlbedo.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==61
gl_FragColor.rgb=clearcoatOut.specularEnvironmentR0;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==62 && defined(METALLICWORKFLOW)
gl_FragColor.rgb=vec3(reflectivityOut.metallic);
#elif DEBUGMODE==71 && defined(METALLICWORKFLOW)
gl_FragColor.rgb=reflectivityOut.metallicF0;
#elif DEBUGMODE==63
gl_FragColor.rgb=vec3(roughness);
#elif DEBUGMODE==64
gl_FragColor.rgb=vec3(alphaG);
#elif DEBUGMODE==65
gl_FragColor.rgb=vec3(NdotV);
#elif DEBUGMODE==66 && defined(CLEARCOAT) && defined(CLEARCOAT_TINT)
gl_FragColor.rgb=clearcoatOut.clearCoatColor.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==67 && defined(CLEARCOAT)
gl_FragColor.rgb=vec3(clearcoatOut.clearCoatRoughness);
#elif DEBUGMODE==68 && defined(CLEARCOAT)
gl_FragColor.rgb=vec3(clearcoatOut.clearCoatNdotV);
#elif DEBUGMODE==69 && defined(SUBSURFACE) && defined(SS_TRANSLUCENCY)
gl_FragColor.rgb=subSurfaceOut.transmittance;
#elif DEBUGMODE==70 && defined(SUBSURFACE) && defined(SS_REFRACTION)
gl_FragColor.rgb=subSurfaceOut.refractionTransmittance;
#elif DEBUGMODE==72
gl_FragColor.rgb=vec3(microSurface);
#elif DEBUGMODE==73
gl_FragColor.rgb=vAlbedoColor.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==74 && !defined(METALLICWORKFLOW)
gl_FragColor.rgb=vReflectivityColor.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==75
gl_FragColor.rgb=vEmissiveColor.rgb;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==80 && defined(RADIANCEOCCLUSION)
gl_FragColor.rgb=vec3(seo);
#elif DEBUGMODE==81 && defined(HORIZONOCCLUSION) && defined(BUMP) && defined(REFLECTIONMAP_3D)
gl_FragColor.rgb=vec3(eho);
#elif DEBUGMODE==82 && defined(MS_BRDF_ENERGY_CONSERVATION)
gl_FragColor.rgb=vec3(energyConservationFactor);
#elif DEBUGMODE==83 && defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)
gl_FragColor.rgb=baseSpecularEnvironmentReflectance;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==84 && defined(CLEARCOAT) && defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)
gl_FragColor.rgb=clearcoatOut.clearCoatEnvironmentReflectance;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==85 && defined(SHEEN) && defined(REFLECTION)
gl_FragColor.rgb=sheenOut.sheenEnvironmentReflectance;
#define DEBUGMODE_GAMMA
#elif DEBUGMODE==86 && defined(ALPHABLEND)
gl_FragColor.rgb=vec3(luminanceOverAlpha);
#elif DEBUGMODE==87
gl_FragColor.rgb=vec3(alpha);
#elif DEBUGMODE==88 && defined(ALBEDO)
gl_FragColor.rgb=vec3(albedoTexture.a);
#elif DEBUGMODE==89
gl_FragColor.rgb=aoOut.ambientOcclusionColor.rgb;
#else
float stripeWidth=30.;float stripePos=floor(gl_FragCoord.x/stripeWidth);float whichColor=mod(stripePos,2.);vec3 color1=vec3(.6,.2,.2);vec3 color2=vec3(.3,.1,.1);gl_FragColor.rgb=mix(color1,color2,whichColor);
#endif
gl_FragColor.rgb*=vDebugMode.y;
#ifdef DEBUGMODE_NORMALIZE
gl_FragColor.rgb=normalize(gl_FragColor.rgb)*0.5+0.5;
#endif
#ifdef DEBUGMODE_GAMMA
gl_FragColor.rgb=toGammaSpace(gl_FragColor.rgb);
#endif
gl_FragColor.a=1.0;
#ifdef PREPASS
#if !defined(PREPASS_OBJECT_ID) || PREPASS_OBJECT_ID_INDEX != 0
WRITE_GEOMETRY_FRAGMENT_OUTPUT(0,toLinearSpace(gl_FragColor)); 
#endif
#if !defined(PREPASS_OBJECT_ID) || PREPASS_OBJECT_ID_INDEX != 1
WRITE_GEOMETRY_FRAGMENT_OUTPUT(1,vec4(0.,0.,0.,0.)); 
#endif
#endif
#ifdef DEBUGMODE_FORCERETURN
return;
#endif
}
#endif
`;N.IncludesShadersStore[Un]||(N.IncludesShadersStore[Un]=tu);const Um={name:Un,shader:tu},wn="proceduralVertexShader",iu=`attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
vPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);
#define CUSTOM_VERTEX_MAIN_END
}`;N.ShadersStore[wn]||(N.ShadersStore[wn]=iu);const wm={name:wn,shader:iu};var su=Object.freeze({__proto__:null,proceduralVertexShader:wm});const Vn="textureProcessorPixelShader",nu=`#ifdef OPERAND_A_TEXTURE
uniform sampler2D textureA;
#endif
#ifdef OPERAND_B_TEXTURE
uniform sampler2D textureB;
#endif
#if defined(OP_LERP) && defined(LERP_T_TEXTURE)
uniform sampler2D textureT;
#endif
#ifdef OPERAND_A_MATRIX
uniform mat4 textureAMatrix;
#endif
#ifdef OPERAND_B_MATRIX
uniform mat4 textureBMatrix;
#endif
#if defined(OP_LERP) && defined(LERP_T_MATRIX)
uniform mat4 textureTMatrix;
#endif
#if !defined(OPERAND_A_TEXTURE) || defined(OPERAND_A_FACTOR)
uniform vec4 factorA;
#endif
#if !defined(OPERAND_B_TEXTURE) || defined(OPERAND_B_FACTOR)
uniform vec4 factorB;
#endif
#if defined(OP_LERP) && (!defined(LERP_T_TEXTURE) || defined(LERP_T_FACTOR))
uniform vec4 factorT;
#endif
#if defined(OP_MULTI_SCATTER_TO_SINGLE_SCATTER) || defined(OP_SINGLE_SCATTER_TO_MULTI_SCATTER)
uniform float scatterAniso;
#endif
varying vec2 vUV;void main() {vec2 uv=vUV;
#ifdef OPERAND_A_TEXTURE
#ifdef OPERAND_A_MATRIX
vec4 a=texture2D(textureA,(textureAMatrix*vec4(uv,1.0,0.0)).xy);
#else
vec4 a=texture2D(textureA,uv);
#endif
#ifdef OPERAND_A_SRGB
a.rgb=mix(a.rgb/12.92,pow((a.rgb+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),a.rgb));
#endif
#ifdef OPERAND_A_CHANNEL_R
a=vec4(a.rrr,a.a);
#elif defined(OPERAND_A_CHANNEL_G)
a=vec4(a.ggg,a.a);
#elif defined(OPERAND_A_CHANNEL_B)
a=vec4(a.bbb,a.a);
#elif defined(OPERAND_A_CHANNEL_A)
a=a.aaaa;
#endif
#ifdef OPERAND_A_FACTOR
a*=factorA;
#endif
#else
vec4 a=factorA;
#endif
#ifdef OPERAND_B_TEXTURE
#ifdef OPERAND_B_MATRIX
vec4 b=texture2D(textureB,(textureBMatrix*vec4(uv,1.0,0.0)).xy);
#else
vec4 b=texture2D(textureB,uv);
#endif
#ifdef OPERAND_B_SRGB
b.rgb=mix(b.rgb/12.92,pow((b.rgb+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),b.rgb));
#endif
#ifdef OPERAND_B_CHANNEL_R
b=vec4(b.rrr,b.a);
#elif defined(OPERAND_B_CHANNEL_G)
b=vec4(b.ggg,b.a);
#elif defined(OPERAND_B_CHANNEL_B)
b=vec4(b.bbb,b.a);
#elif defined(OPERAND_B_CHANNEL_A)
b=b.aaaa;
#endif
#ifdef OPERAND_B_FACTOR
b*=factorB;
#endif
#else
vec4 b=factorB;
#endif
#ifdef OP_MULTI_SCATTER_TO_SINGLE_SCATTER
#ifdef MULTI_SCATTER_SCALE_B
vec4 multiScatter=a*b;
#else
vec4 multiScatter=a;
#endif
vec3 rhoMs=clamp(multiScatter.rgb,vec3(0.0),vec3(1.0));vec3 s=vec3(4.09712)+4.20863*rhoMs-sqrt(vec3(9.59217)+41.6808*rhoMs+17.7126*rhoMs*rhoMs);s=mix(s,vec3(1.0),vec3(equal(rhoMs,vec3(0.0))));vec4 result=vec4((vec3(1.0)-s*s)/max(vec3(1.0)-scatterAniso*s*s,vec3(0.0000001)),multiScatter.a);
#elif defined(OP_SINGLE_SCATTER_TO_MULTI_SCATTER)
vec3 ssAlbedo=clamp(a.rgb,vec3(0.0),vec3(1.0));vec3 s2=(vec3(1.0)-ssAlbedo)/max(vec3(1.0)-scatterAniso*ssAlbedo,vec3(0.0000001));vec3 sq=sqrt(max(s2,vec3(0.0)));vec4 result=vec4((vec3(1.0)-sq)*(vec3(1.0)-0.139*sq)/(vec3(1.0)+1.17*sq),a.a);
#elif defined(OP_CHANNEL_MAX)
float _cmax=max(max(a.r,a.g),a.b);
#ifdef CHANNEL_MAX_INCLUDE_ALPHA
_cmax=max(_cmax,a.a);vec4 result=vec4(_cmax,_cmax,_cmax,_cmax);
#else
vec4 result=vec4(_cmax,_cmax,_cmax,a.a);
#endif
#elif defined(OP_INVERT)
float _ir=a.r; float _ig=a.g; float _ib=a.b; float _ia=a.a;
#ifdef INVERT_R
_ir=1.0-_ir;
#endif
#ifdef INVERT_G
_ig=1.0-_ig;
#endif
#ifdef INVERT_B
_ib=1.0-_ib;
#endif
#ifdef INVERT_A
_ia=1.0-_ia;
#endif
vec4 result=vec4(_ir,_ig,_ib,_ia);
#elif defined(OP_LERP)
#ifdef LERP_T_TEXTURE
#ifdef LERP_T_MATRIX
vec4 t=texture2D(textureT,(textureTMatrix*vec4(uv,1.0,0.0)).xy);
#else
vec4 t=texture2D(textureT,uv);
#endif
#ifdef LERP_T_SRGB
t.rgb=mix(t.rgb/12.92,pow((t.rgb+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),t.rgb));
#endif
#ifdef LERP_T_CHANNEL_R
t=vec4(t.rrr,t.a);
#elif defined(LERP_T_CHANNEL_G)
t=vec4(t.ggg,t.a);
#elif defined(LERP_T_CHANNEL_B)
t=vec4(t.bbb,t.a);
#elif defined(LERP_T_CHANNEL_A)
t=t.aaaa;
#endif
#ifdef LERP_T_FACTOR
t*=factorT;
#endif
#else
vec4 t=factorT;
#endif
vec4 result=mix(a,b,t);
#elif defined(OP_MAX)
vec4 result=max(a,b);
#elif defined(OP_DIVIDE)
vec4 result=a/max(b,vec4(0.00001));
#elif defined(OP_TRANSMISSION_FRACTION)
vec4 result=a/max(a+b*(vec4(1.0)-a),vec4(0.00001));
#elif defined(OP_THIN_WALLED_TRANSMISSION_WEIGHT)
vec4 result=vec4(a.r*(1.0-b.r));
#elif defined(OP_THIN_WALLED_SUBSURFACE_WEIGHT)
float _transmittedScatter=a.r*b.r;vec4 result=vec4(_transmittedScatter/max(1.0-a.r+_transmittedScatter,0.00001));
#elif defined(OP_TRANSMISSION_SCATTER_ALBEDO)
vec3 _extinction=-log(max(a.rgb,vec3(0.0000001)));vec3 _absorption=_extinction-b.rgb;_extinction-=vec3(min(min(min(_absorption.r,_absorption.g),_absorption.b),0.0));vec4 result=vec4(b.rgb/max(_extinction,vec3(0.00001)),b.a);
#else
vec4 result=a*b;
#endif
#ifdef OUTPUT_MASK_R_ZERO
result.r=0.0;
#endif
#ifdef OUTPUT_MASK_G_ZERO
result.g=0.0;
#endif
#ifdef OUTPUT_MASK_B_ZERO
result.b=0.0;
#endif
#ifdef OUTPUT_MASK_A_ONE
result.a=1.0;
#endif
#ifdef OUTPUT_SRGB
result.rgb=mix(result.rgb*12.92,pow(result.rgb,vec3(1.0/2.4))*1.055-0.055,step(vec3(0.0031308),result.rgb));
#endif
gl_FragColor=result;}
`;N.ShadersStore[Vn]||(N.ShadersStore[Vn]=nu);const Vm={name:Vn,shader:nu};var km=Object.freeze({__proto__:null,textureProcessorPixelShader:Vm});const kn="pbrVertexDeclaration",ru=`uniform mat4 view;uniform mat4 viewProjection;uniform vec4 vEyePosition;
#ifdef MULTIVIEW
mat4 viewProjectionR;
#endif
#ifdef ALBEDO
uniform mat4 albedoMatrix;uniform vec2 vAlbedoInfos;
#endif
#ifdef BASE_WEIGHT
uniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;
#endif
uniform float baseDiffuseRoughness;
#ifdef BASE_DIFFUSE_ROUGHNESS
uniform mat4 baseDiffuseRoughnessMatrix;uniform vec2 vBaseDiffuseRoughnessInfos;
#endif
#ifdef AMBIENT
uniform mat4 ambientMatrix;uniform vec4 vAmbientInfos;
#endif
#ifdef BENTNORMAL
uniform mat4 bentNormalMatrix;uniform vec2 vBentNormalInfos;
#endif
#ifdef OPACITY
uniform mat4 opacityMatrix;uniform vec2 vOpacityInfos;
#endif
#ifdef EMISSIVE
uniform vec2 vEmissiveInfos;uniform mat4 emissiveMatrix;
#endif
#ifdef LIGHTMAP
uniform vec2 vLightmapInfos;uniform mat4 lightmapMatrix;
#endif
#ifdef REFLECTIVITY
uniform vec3 vReflectivityInfos;uniform mat4 reflectivityMatrix;
#endif
#ifdef METALLIC_REFLECTANCE
uniform vec2 vMetallicReflectanceInfos;uniform mat4 metallicReflectanceMatrix;
#endif
#ifdef REFLECTANCE
uniform vec2 vReflectanceInfos;uniform mat4 reflectanceMatrix;
#endif
#ifdef MICROSURFACEMAP
uniform vec2 vMicroSurfaceSamplerInfos;uniform mat4 microSurfaceSamplerMatrix;
#endif
#ifdef BUMP
uniform vec3 vBumpInfos;uniform mat4 bumpMatrix;
#endif
#ifdef POINTSIZE
uniform float pointSize;
#endif
uniform vec4 cameraInfo;uniform vec4 vTextureRepetitionHexTilingParams;
#ifdef REFLECTION
uniform vec2 vReflectionInfos;uniform mat4 reflectionMatrix;
#endif
#ifdef CLEARCOAT
#if defined(CLEARCOAT_TEXTURE) || defined(CLEARCOAT_TEXTURE_ROUGHNESS)
uniform vec4 vClearCoatInfos;
#endif
#ifdef CLEARCOAT_TEXTURE
uniform mat4 clearCoatMatrix;
#endif
#ifdef CLEARCOAT_TEXTURE_ROUGHNESS
uniform mat4 clearCoatRoughnessMatrix;
#endif
#ifdef CLEARCOAT_BUMP
uniform vec2 vClearCoatBumpInfos;uniform mat4 clearCoatBumpMatrix;
#endif
#ifdef CLEARCOAT_TINT_TEXTURE
uniform vec2 vClearCoatTintInfos;uniform mat4 clearCoatTintMatrix;
#endif
#endif
#ifdef IRIDESCENCE
#if defined(IRIDESCENCE_TEXTURE) || defined(IRIDESCENCE_THICKNESS_TEXTURE)
uniform vec4 vIridescenceInfos;
#endif
#ifdef IRIDESCENCE_TEXTURE
uniform mat4 iridescenceMatrix;
#endif
#ifdef IRIDESCENCE_THICKNESS_TEXTURE
uniform mat4 iridescenceThicknessMatrix;
#endif
#endif
#ifdef ANISOTROPIC
#ifdef ANISOTROPIC_TEXTURE
uniform vec2 vAnisotropyInfos;uniform mat4 anisotropyMatrix;
#endif
#endif
#ifdef SHEEN
#if defined(SHEEN_TEXTURE) || defined(SHEEN_TEXTURE_ROUGHNESS)
uniform vec4 vSheenInfos;
#endif
#ifdef SHEEN_TEXTURE
uniform mat4 sheenMatrix;
#endif
#ifdef SHEEN_TEXTURE_ROUGHNESS
uniform mat4 sheenRoughnessMatrix;
#endif
#endif
#ifdef SUBSURFACE
#ifdef SS_REFRACTION
uniform vec4 vRefractionInfos;uniform mat4 refractionMatrix;
#endif
#ifdef SS_THICKNESSANDMASK_TEXTURE
uniform vec2 vThicknessInfos;uniform mat4 thicknessMatrix;
#endif
#ifdef SS_REFRACTIONINTENSITY_TEXTURE
uniform vec2 vRefractionIntensityInfos;uniform mat4 refractionIntensityMatrix;
#endif
#ifdef SS_TRANSLUCENCYINTENSITY_TEXTURE
uniform vec2 vTranslucencyIntensityInfos;uniform mat4 translucencyIntensityMatrix;
#endif
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE
uniform vec2 vTranslucencyColorInfos;uniform mat4 translucencyColorMatrix;
#endif
#endif
#ifdef NORMAL
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
#ifdef USESPHERICALFROMREFLECTIONMAP
#ifdef SPHERICAL_HARMONICS
uniform vec3 vSphericalL00;uniform vec3 vSphericalL1_1;uniform vec3 vSphericalL10;uniform vec3 vSphericalL11;uniform vec3 vSphericalL2_2;uniform vec3 vSphericalL2_1;uniform vec3 vSphericalL20;uniform vec3 vSphericalL21;uniform vec3 vSphericalL22;
#else
uniform vec3 vSphericalX;uniform vec3 vSphericalY;uniform vec3 vSphericalZ;uniform vec3 vSphericalXX_ZZ;uniform vec3 vSphericalYY_ZZ;uniform vec3 vSphericalZZ;uniform vec3 vSphericalXY;uniform vec3 vSphericalYZ;uniform vec3 vSphericalZX;
#endif
#endif
#endif
#endif
#ifdef DETAIL
uniform vec4 vDetailInfos;uniform mat4 detailMatrix;
#endif
#include<decalVertexDeclaration>
#define ADDITIONAL_VERTEX_DECLARATION
`;N.IncludesShadersStore[kn]||(N.IncludesShadersStore[kn]=ru);const Gm={name:kn,shader:ru},Gn="pbrUboDeclaration",au=`layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vBentNormalInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBumpInfos;mat4 albedoMatrix;mat4 baseWeightMatrix;mat4 baseDiffuseRoughnessMatrix;mat4 ambientMatrix;mat4 bentNormalMatrix;mat4 opacityMatrix;mat4 emissiveMatrix;mat4 lightmapMatrix;mat4 reflectivityMatrix;mat4 microSurfaceSamplerMatrix;mat4 bumpMatrix;vec2 vTangentSpaceParams;vec4 vAlbedoColor;float baseWeight;float baseDiffuseRoughness;vec4 vLightingIntensity;float pointSize;vec4 vReflectivityColor;vec3 vEmissiveColor;vec3 vAmbientColor;vec2 vDebugMode;vec4 vMetallicReflectanceFactors;vec2 vMetallicReflectanceInfos;mat4 metallicReflectanceMatrix;vec2 vReflectanceInfos;mat4 reflectanceMatrix;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;vec2 vReflectionInfos;mat4 reflectionMatrix;vec3 vReflectionMicrosurfaceInfos;vec3 vReflectionPosition;vec3 vReflectionSize;vec2 vReflectionFilteringInfo;vec3 vReflectionDominantDirection;vec3 vReflectionColor;vec3 vSphericalL00;vec3 vSphericalL1_1;vec3 vSphericalL10;vec3 vSphericalL11;vec3 vSphericalL2_2;vec3 vSphericalL2_1;vec3 vSphericalL20;vec3 vSphericalL21;vec3 vSphericalL22;vec3 vSphericalX;vec3 vSphericalY;vec3 vSphericalZ;vec3 vSphericalXX_ZZ;vec3 vSphericalYY_ZZ;vec3 vSphericalZZ;vec3 vSphericalXY;vec3 vSphericalYZ;vec3 vSphericalZX;
#define ADDITIONAL_UBO_DECLARATION
};
#include<sceneUboDeclaration>
#include<meshUboDeclaration>
`;N.IncludesShadersStore[Gn]||(N.IncludesShadersStore[Gn]=au);const ou={name:Gn,shader:au},Hn="bumpVertexDeclaration",lu=`#if defined(BUMP) || defined(BENTNORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)
#if defined(TANGENT) && defined(NORMAL) 
varying mat3 vTBN;
#endif
#endif
`;N.IncludesShadersStore[Hn]||(N.IncludesShadersStore[Hn]=lu);const Hm={name:Hn,shader:lu},Xn="pbrVertexShader",cu=`#define PBR_VERTEX_SHADER
#define CUSTOM_VERTEX_EXTENSION
precision highp float;
#include<__decl__pbrVertex>
#define CUSTOM_VERTEX_BEGIN
attribute vec3 position;
#ifdef NORMAL
attribute vec3 normal;
#endif
#ifdef TANGENT
attribute vec4 tangent;
#endif
#ifdef UV1
attribute vec2 uv;
#endif
#include<uvAttributeDeclaration>[2..7]
#include<mainUVVaryingDeclaration>[1..7]
#ifdef VERTEXCOLOR
attribute vec4 color;
#endif
#include<helperFunctions>
#include<pbrBRDFFunctions>
#include<bonesDeclaration>
#include<bakedVertexAnimationDeclaration>
#include<instancesDeclaration>
#include<prePassVertexDeclaration>
#include<samplerVertexDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo)
#include<samplerVertexDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight)
#include<samplerVertexDeclaration>(_DEFINENAME_,BASE_DIFFUSE_ROUGHNESS,_VARYINGNAME_,BaseDiffuseRoughness)
#include<samplerVertexDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail)
#include<samplerVertexDeclaration>(_DEFINENAME_,AMBIENT,_VARYINGNAME_,Ambient)
#include<samplerVertexDeclaration>(_DEFINENAME_,BENTNORMAL,_VARYINGNAME_,BentNormal)
#include<samplerVertexDeclaration>(_DEFINENAME_,OPACITY,_VARYINGNAME_,Opacity)
#include<samplerVertexDeclaration>(_DEFINENAME_,EMISSIVE,_VARYINGNAME_,Emissive)
#include<samplerVertexDeclaration>(_DEFINENAME_,LIGHTMAP,_VARYINGNAME_,Lightmap)
#include<samplerVertexDeclaration>(_DEFINENAME_,REFLECTIVITY,_VARYINGNAME_,Reflectivity)
#include<samplerVertexDeclaration>(_DEFINENAME_,MICROSURFACEMAP,_VARYINGNAME_,MicroSurfaceSampler)
#include<samplerVertexDeclaration>(_DEFINENAME_,METALLIC_REFLECTANCE,_VARYINGNAME_,MetallicReflectance)
#include<samplerVertexDeclaration>(_DEFINENAME_,REFLECTANCE,_VARYINGNAME_,Reflectance)
#include<samplerVertexDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump)
#include<samplerVertexDeclaration>(_DEFINENAME_,DECAL,_VARYINGNAME_,Decal)
#ifdef CLEARCOAT
#include<samplerVertexDeclaration>(_DEFINENAME_,CLEARCOAT_TEXTURE,_VARYINGNAME_,ClearCoat)
#include<samplerVertexDeclaration>(_DEFINENAME_,CLEARCOAT_TEXTURE_ROUGHNESS,_VARYINGNAME_,ClearCoatRoughness)
#include<samplerVertexDeclaration>(_DEFINENAME_,CLEARCOAT_BUMP,_VARYINGNAME_,ClearCoatBump)
#include<samplerVertexDeclaration>(_DEFINENAME_,CLEARCOAT_TINT_TEXTURE,_VARYINGNAME_,ClearCoatTint)
#endif
#ifdef IRIDESCENCE
#include<samplerVertexDeclaration>(_DEFINENAME_,IRIDESCENCE_TEXTURE,_VARYINGNAME_,Iridescence)
#include<samplerVertexDeclaration>(_DEFINENAME_,IRIDESCENCE_THICKNESS_TEXTURE,_VARYINGNAME_,IridescenceThickness)
#endif
#ifdef SHEEN
#include<samplerVertexDeclaration>(_DEFINENAME_,SHEEN_TEXTURE,_VARYINGNAME_,Sheen)
#include<samplerVertexDeclaration>(_DEFINENAME_,SHEEN_TEXTURE_ROUGHNESS,_VARYINGNAME_,SheenRoughness)
#endif
#ifdef ANISOTROPIC
#include<samplerVertexDeclaration>(_DEFINENAME_,ANISOTROPIC_TEXTURE,_VARYINGNAME_,Anisotropy)
#endif
#ifdef SUBSURFACE
#include<samplerVertexDeclaration>(_DEFINENAME_,SS_THICKNESSANDMASK_TEXTURE,_VARYINGNAME_,Thickness)
#include<samplerVertexDeclaration>(_DEFINENAME_,SS_REFRACTIONINTENSITY_TEXTURE,_VARYINGNAME_,RefractionIntensity)
#include<samplerVertexDeclaration>(_DEFINENAME_,SS_TRANSLUCENCYINTENSITY_TEXTURE,_VARYINGNAME_,TranslucencyIntensity)
#include<samplerVertexDeclaration>(_DEFINENAME_,SS_TRANSLUCENCYCOLOR_TEXTURE,_VARYINGNAME_,TranslucencyColor)
#endif
varying vec3 vPositionW;
#if defined(MULTIVIEW) && (defined(REFRACTED_BACKGROUND_EYE_LAYERS) || defined(SS_REFRACTIONMAP_EYE_LAYERS))
varying float vEyeLayer;
#endif
#if DEBUGMODE>0
varying vec4 vClipSpacePosition;
#endif
#ifdef NORMAL
varying vec3 vNormalW;
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
varying vec3 vEnvironmentIrradiance;
#include<harmonicsFunctions>
#endif
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
varying vec4 vColor;
#endif
#include<bumpVertexDeclaration>
#include<clipPlaneVertexDeclaration>
#include<fogVertexDeclaration>
#include<__decl__lightVxFragment>[0..maxSimultaneousLights]
#include<morphTargetsVertexGlobalDeclaration>
#include<morphTargetsVertexDeclaration>[0..maxSimultaneousMorphTargets]
#ifdef REFLECTIONMAP_SKYBOX
varying vec3 vPositionUVW;
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
varying vec3 vDirectionW;
#endif
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
varying float vViewDepth;
#endif
#include<logDepthDeclaration>
#define CUSTOM_VERTEX_DEFINITIONS
void main(void) {
#define CUSTOM_VERTEX_MAIN_BEGIN
vec3 positionUpdated=position;
#ifdef NORMAL
vec3 normalUpdated=normal;
#endif
#ifdef TANGENT
vec4 tangentUpdated=tangent;
#endif
#ifdef UV1
vec2 uvUpdated=uv;
#endif
#ifdef UV2
vec2 uv2Updated=uv2;
#endif
#ifdef VERTEXCOLOR
vec4 colorUpdated=color;
#endif
#include<morphTargetsVertexGlobal>
#include<morphTargetsVertex>[0..maxSimultaneousMorphTargets]
#ifdef REFLECTIONMAP_SKYBOX
vPositionUVW=positionUpdated;
#endif
#define CUSTOM_VERTEX_UPDATE_POSITION
#define CUSTOM_VERTEX_UPDATE_NORMAL
#include<instancesVertex>
#if defined(PREPASS) && ((defined(PREPASS_VELOCITY) || defined(PREPASS_VELOCITY_LINEAR)) && !defined(BONES_VELOCITY_ENABLED)
vCurrentPosition=viewProjection*finalWorld*vec4(positionUpdated,1.0);vPreviousPosition=previousViewProjection*finalPreviousWorld*vec4(positionUpdated,1.0);
#endif
#include<bonesVertex>
#include<bakedVertexAnimation>
vec4 worldPos=finalWorld*vec4(positionUpdated,1.0);vPositionW=vec3(worldPos);
#ifdef PREPASS
#include<prePassVertex>
#endif
#ifdef NORMAL
mat3 normalWorld=mat3(finalWorld);
#if defined(INSTANCES) && defined(THIN_INSTANCES)
vNormalW=normalUpdated/vec3(dot(normalWorld[0],normalWorld[0]),dot(normalWorld[1],normalWorld[1]),dot(normalWorld[2],normalWorld[2]));vNormalW=normalize(normalWorld*vNormalW);
#else
#ifdef NONUNIFORMSCALING
normalWorld=transposeMat3(inverseMat3(normalWorld));
#endif
vNormalW=normalize(normalWorld*normalUpdated);
#endif
#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)
#if BASE_DIFFUSE_MODEL != BRDF_DIFFUSE_MODEL_LAMBERT && BASE_DIFFUSE_MODEL != BRDF_DIFFUSE_MODEL_LEGACY
vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);float NdotV=max(dot(vNormalW,viewDirectionW),0.0);vec3 roughNormal=mix(vNormalW,viewDirectionW,(0.5*(1.0-NdotV))*baseDiffuseRoughness);vec3 reflectionVector=vec3(reflectionMatrix*vec4(roughNormal,0)).xyz;
#else
vec3 reflectionVector=vec3(reflectionMatrix*vec4(vNormalW,0)).xyz;
#endif
#ifdef REFLECTIONMAP_OPPOSITEZ
reflectionVector.z*=-1.0;
#endif
vEnvironmentIrradiance=computeEnvironmentIrradiance(reflectionVector);
#endif
#endif
#define CUSTOM_VERTEX_UPDATE_WORLDPOS
#if defined(MULTIVIEW) && (defined(REFRACTED_BACKGROUND_EYE_LAYERS) || defined(SS_REFRACTIONMAP_EYE_LAYERS))
vEyeLayer=float(gl_ViewID_OVR);
#endif
#ifdef MULTIVIEW
if (gl_ViewID_OVR==0u) {gl_Position=viewProjection*worldPos;} else {gl_Position=viewProjectionR*worldPos;}
#else
gl_Position=viewProjection*worldPos;
#endif
#if DEBUGMODE>0
vClipSpacePosition=gl_Position;
#endif
#if defined(REFLECTIONMAP_EQUIRECTANGULAR_FIXED) || defined(REFLECTIONMAP_MIRROREDEQUIRECTANGULAR_FIXED)
vDirectionW=normalize(vec3(finalWorld*vec4(positionUpdated,0.0)));
#endif
#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
#ifdef RIGHT_HANDED
vViewDepth=-(view*worldPos).z;
#else
vViewDepth=(view*worldPos).z;
#endif
#endif
#ifndef UV1
vec2 uvUpdated=vec2(0.,0.);
#endif
#ifndef UV2
vec2 uv2Updated=vec2(0.,0.);
#endif
#ifdef MAINUV1
vMainUV1=uvUpdated;
#endif
#ifdef MAINUV2
vMainUV2=uv2Updated;
#endif
#include<uvVariableDeclaration>[3..7]
#include<samplerVertexImplementation>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_MATRIXNAME_,albedo,_INFONAME_,AlbedoInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_MATRIXNAME_,baseWeight,_INFONAME_,BaseWeightInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BASE_DIFFUSE_ROUGHNESS,_VARYINGNAME_,BaseDiffuseRoughness,_MATRIXNAME_,baseDiffuseRoughness,_INFONAME_,BaseDiffuseRoughnessInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_MATRIXNAME_,detail,_INFONAME_,DetailInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,AMBIENT,_VARYINGNAME_,Ambient,_MATRIXNAME_,ambient,_INFONAME_,AmbientInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BENTNORMAL,_VARYINGNAME_,BentNormal,_MATRIXNAME_,bentNormal,_INFONAME_,BentNormalInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,OPACITY,_VARYINGNAME_,Opacity,_MATRIXNAME_,opacity,_INFONAME_,OpacityInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,EMISSIVE,_VARYINGNAME_,Emissive,_MATRIXNAME_,emissive,_INFONAME_,EmissiveInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,LIGHTMAP,_VARYINGNAME_,Lightmap,_MATRIXNAME_,lightmap,_INFONAME_,LightmapInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,REFLECTIVITY,_VARYINGNAME_,Reflectivity,_MATRIXNAME_,reflectivity,_INFONAME_,ReflectivityInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,MICROSURFACEMAP,_VARYINGNAME_,MicroSurfaceSampler,_MATRIXNAME_,microSurfaceSampler,_INFONAME_,MicroSurfaceSamplerInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,METALLIC_REFLECTANCE,_VARYINGNAME_,MetallicReflectance,_MATRIXNAME_,metallicReflectance,_INFONAME_,MetallicReflectanceInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,REFLECTANCE,_VARYINGNAME_,Reflectance,_MATRIXNAME_,reflectance,_INFONAME_,ReflectanceInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_MATRIXNAME_,bump,_INFONAME_,BumpInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,DECAL,_VARYINGNAME_,Decal,_MATRIXNAME_,decal,_INFONAME_,DecalInfos.x)
#ifdef CLEARCOAT
#include<samplerVertexImplementation>(_DEFINENAME_,CLEARCOAT_TEXTURE,_VARYINGNAME_,ClearCoat,_MATRIXNAME_,clearCoat,_INFONAME_,ClearCoatInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,CLEARCOAT_TEXTURE_ROUGHNESS,_VARYINGNAME_,ClearCoatRoughness,_MATRIXNAME_,clearCoatRoughness,_INFONAME_,ClearCoatInfos.z)
#include<samplerVertexImplementation>(_DEFINENAME_,CLEARCOAT_BUMP,_VARYINGNAME_,ClearCoatBump,_MATRIXNAME_,clearCoatBump,_INFONAME_,ClearCoatBumpInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,CLEARCOAT_TINT_TEXTURE,_VARYINGNAME_,ClearCoatTint,_MATRIXNAME_,clearCoatTint,_INFONAME_,ClearCoatTintInfos.x)
#endif
#ifdef IRIDESCENCE
#include<samplerVertexImplementation>(_DEFINENAME_,IRIDESCENCE_TEXTURE,_VARYINGNAME_,Iridescence,_MATRIXNAME_,iridescence,_INFONAME_,IridescenceInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,IRIDESCENCE_THICKNESS_TEXTURE,_VARYINGNAME_,IridescenceThickness,_MATRIXNAME_,iridescenceThickness,_INFONAME_,IridescenceInfos.z)
#endif
#ifdef SHEEN
#include<samplerVertexImplementation>(_DEFINENAME_,SHEEN_TEXTURE,_VARYINGNAME_,Sheen,_MATRIXNAME_,sheen,_INFONAME_,SheenInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SHEEN_TEXTURE_ROUGHNESS,_VARYINGNAME_,SheenRoughness,_MATRIXNAME_,sheenRoughness,_INFONAME_,SheenInfos.z)
#endif
#ifdef ANISOTROPIC
#include<samplerVertexImplementation>(_DEFINENAME_,ANISOTROPIC_TEXTURE,_VARYINGNAME_,Anisotropy,_MATRIXNAME_,anisotropy,_INFONAME_,AnisotropyInfos.x)
#endif
#ifdef SUBSURFACE
#include<samplerVertexImplementation>(_DEFINENAME_,SS_THICKNESSANDMASK_TEXTURE,_VARYINGNAME_,Thickness,_MATRIXNAME_,thickness,_INFONAME_,ThicknessInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SS_REFRACTIONINTENSITY_TEXTURE,_VARYINGNAME_,RefractionIntensity,_MATRIXNAME_,refractionIntensity,_INFONAME_,RefractionIntensityInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SS_TRANSLUCENCYINTENSITY_TEXTURE,_VARYINGNAME_,TranslucencyIntensity,_MATRIXNAME_,translucencyIntensity,_INFONAME_,TranslucencyIntensityInfos.x)
#include<samplerVertexImplementation>(_DEFINENAME_,SS_TRANSLUCENCYCOLOR_TEXTURE,_VARYINGNAME_,TranslucencyColor,_MATRIXNAME_,translucencyColor,_INFONAME_,TranslucencyColorInfos.x)
#endif
#include<bumpVertex>
#include<clipPlaneVertex>
#include<fogVertex>
#include<shadowsVertex>[0..maxSimultaneousLights]
#include<vertexColorMixing>
#if defined(POINTSIZE) && !defined(WEBGPU)
gl_PointSize=pointSize;
#endif
#include<logDepthVertex>
#define CUSTOM_VERTEX_MAIN_END
}
`;N.ShadersStore[Xn]||(N.ShadersStore[Xn]=cu);const Xm=[nm,Gm,qc,Af,ou,rm,vf,xl,df,B_,U_,k_,am,om,Jc,Hm,G_,Gh,lm,cm,w_,V_,Ml,H_,X_,W_,z_,Y_,fm,um,hm,Q_,K_,dm,_m,mm,Hh];for(const a of Xm)N.IncludesShadersStore[a.name]||(N.IncludesShadersStore[a.name]=a.shader);const Wm={name:Xn,shader:cu};var zm=Object.freeze({__proto__:null,pbrVertexShader:Wm});const Wn="pbrFragmentDeclaration",fu=`uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiveColor;uniform float visibility;uniform vec3 vAmbientColor;
#ifdef ALBEDO
uniform vec2 vAlbedoInfos;
#endif
#ifdef BASE_WEIGHT
uniform vec2 vBaseWeightInfos;
#endif
#ifdef BASE_DIFFUSE_ROUGHNESS
uniform vec2 vBaseDiffuseRoughnessInfos;
#endif
#ifdef AMBIENT
uniform vec4 vAmbientInfos;
#endif
#if defined(BUMP) || defined(BENTNORMAL)
uniform vec2 vTangentSpaceParams;
#endif
#ifdef BENTNORMAL
uniform vec2 vBentNormalInfos;
#endif
#ifdef BUMP
uniform vec3 vBumpInfos;
#endif
#ifdef OPACITY
uniform vec2 vOpacityInfos;
#endif
#ifdef EMISSIVE
uniform vec2 vEmissiveInfos;
#endif
#ifdef LIGHTMAP
uniform vec2 vLightmapInfos;
#endif
#ifdef REFLECTIVITY
uniform vec3 vReflectivityInfos;
#endif
#ifdef MICROSURFACEMAP
uniform vec2 vMicroSurfaceSamplerInfos;
#endif
#if defined(REFLECTIONMAP_SPHERICAL) || defined(REFLECTIONMAP_PROJECTION) || defined(SS_REFRACTION) || defined(PREPASS)
uniform mat4 view;
#endif
#ifdef REFLECTION
uniform vec2 vReflectionInfos;
#ifdef REALTIME_FILTERING
uniform vec2 vReflectionFilteringInfo;
#endif
uniform mat4 reflectionMatrix;uniform vec3 vReflectionMicrosurfaceInfos;
#if defined(USEIRRADIANCEMAP) && defined(USE_IRRADIANCE_DOMINANT_DIRECTION)
uniform vec3 vReflectionDominantDirection;
#endif
#if defined(USE_LOCAL_REFLECTIONMAP_CUBIC) && defined(REFLECTIONMAP_CUBIC)
uniform vec3 vReflectionPosition;uniform vec3 vReflectionSize;
#endif
#endif
#if defined(SS_REFRACTION) && defined(SS_USE_LOCAL_REFRACTIONMAP_CUBIC)
uniform vec3 vRefractionPosition;uniform vec3 vRefractionSize;
#endif
#ifdef CLEARCOAT
uniform vec2 vClearCoatParams;uniform vec4 vClearCoatRefractionParams;
#if defined(CLEARCOAT_TEXTURE) || defined(CLEARCOAT_TEXTURE_ROUGHNESS)
uniform vec4 vClearCoatInfos;
#endif
#ifdef CLEARCOAT_TEXTURE
uniform mat4 clearCoatMatrix;
#endif
#ifdef CLEARCOAT_TEXTURE_ROUGHNESS
uniform mat4 clearCoatRoughnessMatrix;
#endif
#ifdef CLEARCOAT_BUMP
uniform vec2 vClearCoatBumpInfos;uniform vec2 vClearCoatTangentSpaceParams;uniform mat4 clearCoatBumpMatrix;
#endif
#ifdef CLEARCOAT_TINT
uniform vec4 vClearCoatTintParams;uniform float clearCoatColorAtDistance;
#ifdef CLEARCOAT_TINT_TEXTURE
uniform vec2 vClearCoatTintInfos;uniform mat4 clearCoatTintMatrix;
#endif
#endif
#endif
#ifdef IRIDESCENCE
uniform vec4 vIridescenceParams;
#if defined(IRIDESCENCE_TEXTURE) || defined(IRIDESCENCE_THICKNESS_TEXTURE)
uniform vec4 vIridescenceInfos;
#endif
#ifdef IRIDESCENCE_TEXTURE
uniform mat4 iridescenceMatrix;
#endif
#ifdef IRIDESCENCE_THICKNESS_TEXTURE
uniform mat4 iridescenceThicknessMatrix;
#endif
#endif
#ifdef ANISOTROPIC
uniform vec3 vAnisotropy;
#ifdef ANISOTROPIC_TEXTURE
uniform vec2 vAnisotropyInfos;uniform mat4 anisotropyMatrix;
#endif
#endif
#ifdef SHEEN
uniform vec4 vSheenColor;
#ifdef SHEEN_ROUGHNESS
uniform float vSheenRoughness;
#endif
#if defined(SHEEN_TEXTURE) || defined(SHEEN_TEXTURE_ROUGHNESS)
uniform vec4 vSheenInfos;
#endif
#ifdef SHEEN_TEXTURE
uniform mat4 sheenMatrix;
#endif
#ifdef SHEEN_TEXTURE_ROUGHNESS
uniform mat4 sheenRoughnessMatrix;
#endif
#endif
#ifdef SUBSURFACE
#ifdef SS_REFRACTION
uniform vec4 vRefractionMicrosurfaceInfos;uniform vec4 vRefractionInfos;uniform mat4 refractionMatrix;
#ifdef REALTIME_FILTERING
uniform vec2 vRefractionFilteringInfo;
#endif
#ifdef SS_DISPERSION
uniform float dispersion;
#endif
#endif
#ifdef SS_THICKNESSANDMASK_TEXTURE
uniform vec2 vThicknessInfos;uniform mat4 thicknessMatrix;
#endif
#ifdef SS_REFRACTIONINTENSITY_TEXTURE
uniform vec2 vRefractionIntensityInfos;uniform mat4 refractionIntensityMatrix;
#endif
#ifdef SS_TRANSLUCENCYINTENSITY_TEXTURE
uniform vec2 vTranslucencyIntensityInfos;uniform mat4 translucencyIntensityMatrix;
#endif
uniform vec2 vThicknessParam;uniform vec3 vDiffusionDistance;uniform vec4 vTintColor;uniform vec3 vSubSurfaceIntensity;uniform vec4 vTranslucencyColor;
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE
uniform vec2 vTranslucencyColorInfos;uniform mat4 translucencyColorMatrix;
#endif
#endif
#ifdef PREPASS
#ifdef SS_SCATTERING
uniform float scatteringDiffusionProfile;
#endif
#endif
#if DEBUGMODE>0
uniform vec2 vDebugMode;
#endif
#ifdef DETAIL
uniform vec4 vDetailInfos;
#endif
#include<decalFragmentDeclaration>
#ifdef USESPHERICALFROMREFLECTIONMAP
#ifdef SPHERICAL_HARMONICS
uniform vec3 vSphericalL00;uniform vec3 vSphericalL1_1;uniform vec3 vSphericalL10;uniform vec3 vSphericalL11;uniform vec3 vSphericalL2_2;uniform vec3 vSphericalL2_1;uniform vec3 vSphericalL20;uniform vec3 vSphericalL21;uniform vec3 vSphericalL22;
#else
uniform vec3 vSphericalX;uniform vec3 vSphericalY;uniform vec3 vSphericalZ;uniform vec3 vSphericalXX_ZZ;uniform vec3 vSphericalYY_ZZ;uniform vec3 vSphericalZZ;uniform vec3 vSphericalXY;uniform vec3 vSphericalYZ;uniform vec3 vSphericalZX;
#endif
#endif
#if TEXTURE_REPETITION_MODE>0
uniform vec4 vTextureRepetitionHexTilingParams;
#endif
#define ADDITIONAL_FRAGMENT_DECLARATION
`;N.IncludesShadersStore[Wn]||(N.IncludesShadersStore[Wn]=fu);const Ym={name:Wn,shader:fu},zn="samplerFragmentAlternateDeclaration",uu=`#ifdef _DEFINENAME_
#if _DEFINENAME_DIRECTUV==1
#define v_VARYINGNAME_UV vMainUV1
#elif _DEFINENAME_DIRECTUV==2
#define v_VARYINGNAME_UV vMainUV2
#elif _DEFINENAME_DIRECTUV==3
#define v_VARYINGNAME_UV vMainUV3
#elif _DEFINENAME_DIRECTUV==4
#define v_VARYINGNAME_UV vMainUV4
#elif _DEFINENAME_DIRECTUV==5
#define v_VARYINGNAME_UV vMainUV5
#elif _DEFINENAME_DIRECTUV==6
#define v_VARYINGNAME_UV vMainUV6
#else
varying vec2 v_VARYINGNAME_UV;
#endif
#endif
`;N.IncludesShadersStore[zn]||(N.IncludesShadersStore[zn]=uu);const Km={name:zn,shader:uu},Yn="pbrFragmentSamplersDeclaration",hu=`#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_DIFFUSE_ROUGHNESS,_VARYINGNAME_,BaseDiffuseRoughness,_SAMPLERNAME_,baseDiffuseRoughness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,AMBIENT,_VARYINGNAME_,Ambient,_SAMPLERNAME_,ambient)
#include<samplerFragmentDeclaration>(_DEFINENAME_,BENTNORMAL,_VARYINGNAME_,BentNormal,_SAMPLERNAME_,bentNormal)
#include<samplerFragmentDeclaration>(_DEFINENAME_,OPACITY,_VARYINGNAME_,Opacity,_SAMPLERNAME_,opacity)
#include<samplerFragmentDeclaration>(_DEFINENAME_,EMISSIVE,_VARYINGNAME_,Emissive,_SAMPLERNAME_,emissive)
#include<samplerFragmentDeclaration>(_DEFINENAME_,LIGHTMAP,_VARYINGNAME_,Lightmap,_SAMPLERNAME_,lightmap)
#include<samplerFragmentDeclaration>(_DEFINENAME_,REFLECTIVITY,_VARYINGNAME_,Reflectivity,_SAMPLERNAME_,reflectivity)
#include<samplerFragmentDeclaration>(_DEFINENAME_,MICROSURFACEMAP,_VARYINGNAME_,MicroSurfaceSampler,_SAMPLERNAME_,microSurface)
#include<samplerFragmentDeclaration>(_DEFINENAME_,METALLIC_REFLECTANCE,_VARYINGNAME_,MetallicReflectance,_SAMPLERNAME_,metallicReflectance)
#include<samplerFragmentDeclaration>(_DEFINENAME_,REFLECTANCE,_VARYINGNAME_,Reflectance,_SAMPLERNAME_,reflectance)
#include<samplerFragmentDeclaration>(_DEFINENAME_,DECAL,_VARYINGNAME_,Decal,_SAMPLERNAME_,decal)
#ifdef CLEARCOAT
#include<samplerFragmentDeclaration>(_DEFINENAME_,CLEARCOAT_TEXTURE,_VARYINGNAME_,ClearCoat,_SAMPLERNAME_,clearCoat)
#include<samplerFragmentAlternateDeclaration>(_DEFINENAME_,CLEARCOAT_TEXTURE_ROUGHNESS,_VARYINGNAME_,ClearCoatRoughness)
#if defined(CLEARCOAT_TEXTURE_ROUGHNESS)
uniform sampler2D clearCoatRoughnessSampler;
#endif
#include<samplerFragmentDeclaration>(_DEFINENAME_,CLEARCOAT_BUMP,_VARYINGNAME_,ClearCoatBump,_SAMPLERNAME_,clearCoatBump)
#include<samplerFragmentDeclaration>(_DEFINENAME_,CLEARCOAT_TINT_TEXTURE,_VARYINGNAME_,ClearCoatTint,_SAMPLERNAME_,clearCoatTint)
#endif
#ifdef IRIDESCENCE
#include<samplerFragmentDeclaration>(_DEFINENAME_,IRIDESCENCE_TEXTURE,_VARYINGNAME_,Iridescence,_SAMPLERNAME_,iridescence)
#include<samplerFragmentDeclaration>(_DEFINENAME_,IRIDESCENCE_THICKNESS_TEXTURE,_VARYINGNAME_,IridescenceThickness,_SAMPLERNAME_,iridescenceThickness)
#endif
#ifdef SHEEN
#include<samplerFragmentDeclaration>(_DEFINENAME_,SHEEN_TEXTURE,_VARYINGNAME_,Sheen,_SAMPLERNAME_,sheen)
#include<samplerFragmentAlternateDeclaration>(_DEFINENAME_,SHEEN_TEXTURE_ROUGHNESS,_VARYINGNAME_,SheenRoughness)
#if defined(SHEEN_ROUGHNESS) && defined(SHEEN_TEXTURE_ROUGHNESS)
uniform sampler2D sheenRoughnessSampler;
#endif
#endif
#ifdef ANISOTROPIC
#include<samplerFragmentDeclaration>(_DEFINENAME_,ANISOTROPIC_TEXTURE,_VARYINGNAME_,Anisotropy,_SAMPLERNAME_,anisotropy)
#endif
#include<pbrFragmentReflectionDeclaration>
#ifdef ENVIRONMENTBRDF
uniform sampler2D environmentBrdfSampler;
#endif
#ifdef SUBSURFACE
#ifdef SS_REFRACTION
#ifdef SS_REFRACTIONMAP_3D
#define sampleRefraction(s,c) textureCube(s,c)
uniform samplerCube refractionSampler;
#ifdef LODBASEDMICROSFURACE
#define sampleRefractionLod(s,c,l) textureCubeLodEXT(s,c,l)
#else
uniform samplerCube refractionSamplerLow;uniform samplerCube refractionSamplerHigh;
#endif
#elif defined(MULTIVIEW) && defined(SS_REFRACTIONMAP_EYE_LAYERS)
#ifdef SS_REFRACTIONMAP_EYE_LAYERS_HIGHP
#define refractionSampler2D highp sampler2DArray
#else
#define refractionSampler2D mediump sampler2DArray
#endif
#define sampleRefraction(s,c) texture(s,vec3(c,vEyeLayer))
#define sampleRefractionLod(s,c,l) textureLod(s,vec3(c,vEyeLayer),l)
#define refractionProjectionCoords(p,view,refractionMatrix) eyeLayerProjectionCoords(p)
uniform refractionSampler2D refractionSampler;
#else
#define sampleRefraction(s,c) texture2D(s,c)
uniform sampler2D refractionSampler;
#ifdef LODBASEDMICROSFURACE
#define sampleRefractionLod(s,c,l) texture2DLodEXT(s,c,l)
#else
uniform sampler2D refractionSamplerLow;uniform sampler2D refractionSamplerHigh;
#endif
#endif
#endif
#include<samplerFragmentDeclaration>(_DEFINENAME_,SS_THICKNESSANDMASK_TEXTURE,_VARYINGNAME_,Thickness,_SAMPLERNAME_,thickness)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SS_REFRACTIONINTENSITY_TEXTURE,_VARYINGNAME_,RefractionIntensity,_SAMPLERNAME_,refractionIntensity)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SS_TRANSLUCENCYINTENSITY_TEXTURE,_VARYINGNAME_,TranslucencyIntensity,_SAMPLERNAME_,translucencyIntensity)
#include<samplerFragmentDeclaration>(_DEFINENAME_,SS_TRANSLUCENCYCOLOR_TEXTURE,_VARYINGNAME_,TranslucencyColor,_SAMPLERNAME_,translucencyColor)
#endif
#ifdef IBL_CDF_FILTERING
uniform sampler2D icdfSampler;
#endif
`;N.IncludesShadersStore[Yn]||(N.IncludesShadersStore[Yn]=hu);const Qm={name:Yn,shader:hu},Kn="decalFragment",du=`#ifdef DECAL
#ifdef GAMMADECAL
decalColor.rgb=toLinearSpace(decalColor.rgb);
#endif
#ifdef DECAL_SMOOTHALPHA
decalColor.a*=decalColor.a;
#endif
surfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);
#endif
`;N.IncludesShadersStore[Kn]||(N.IncludesShadersStore[Kn]=du);const qm={name:Kn,shader:du},Qn="pbrBlockAlbedoOpacity",_u=`struct albedoOpacityOutParams
{vec3 surfaceAlbedo;float alpha;};
#define pbr_inline
albedoOpacityOutParams albedoOpacityBlock(
in vec4 vAlbedoColor
#ifdef ALBEDO
,in vec4 albedoTexture
,in vec2 albedoInfos
#endif
,in float baseWeight
#ifdef BASE_WEIGHT
,in vec4 baseWeightTexture
,in vec2 vBaseWeightInfos
#endif
#ifdef OPACITY
,in vec4 opacityMap
,in vec2 vOpacityInfos
#endif
#ifdef DETAIL
,in vec4 detailColor
,in vec4 vDetailInfos
#endif
#ifdef DECAL
,in vec4 decalColor
,in vec4 vDecalInfos
#endif
)
{albedoOpacityOutParams outParams;vec3 surfaceAlbedo=vAlbedoColor.rgb;float alpha=vAlbedoColor.a;
#ifdef ALBEDO
#if defined(ALPHAFROMALBEDO) || defined(ALPHATEST)
alpha*=albedoTexture.a;
#endif
#ifdef GAMMAALBEDO
surfaceAlbedo*=toLinearSpace(albedoTexture.rgb);
#else
surfaceAlbedo*=albedoTexture.rgb;
#endif
surfaceAlbedo*=albedoInfos.y;
#endif
#ifndef DECAL_AFTER_DETAIL
#include<decalFragment>
#endif
#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)
surfaceAlbedo*=vColor.rgb;
#endif
#ifdef DETAIL
float detailAlbedo=2.0*mix(0.5,detailColor.r,vDetailInfos.y);surfaceAlbedo.rgb=surfaceAlbedo.rgb*detailAlbedo*detailAlbedo; 
#endif
#ifdef DECAL_AFTER_DETAIL
#include<decalFragment>
#endif
#define CUSTOM_FRAGMENT_UPDATE_ALBEDO
surfaceAlbedo*=baseWeight;
#ifdef BASE_WEIGHT
surfaceAlbedo*=baseWeightTexture.r;
#endif
#ifdef OPACITY
#ifdef OPACITYRGB
alpha=getLuminance(opacityMap.rgb);
#else
alpha*=opacityMap.a;
#endif
alpha*=vOpacityInfos.y;
#endif
#if defined(VERTEXALPHA) || defined(INSTANCESCOLOR) && defined(INSTANCES)
alpha*=vColor.a;
#endif
#if !defined(SS_LINKREFRACTIONTOTRANSPARENCY) && !defined(ALPHAFRESNEL)
#ifdef ALPHATEST
#if DEBUGMODE != 88
if (alpha<ALPHATESTVALUE)
discard;
#endif
#ifndef ALPHABLEND
alpha=1.0;
#endif
#endif
#endif
outParams.surfaceAlbedo=surfaceAlbedo;outParams.alpha=alpha;return outParams;}
`;N.IncludesShadersStore[Qn]||(N.IncludesShadersStore[Qn]=_u);const jm={name:Qn,shader:_u},qn="pbrBlockReflectivity",mu=`struct reflectivityOutParams
{float microSurface;float roughness;float diffuseRoughness;float reflectanceF0;vec3 reflectanceF90;vec3 colorReflectanceF0;vec3 colorReflectanceF90;
#ifdef METALLICWORKFLOW
vec3 surfaceAlbedo;float metallic;float specularWeight;vec3 dielectricColorF0;
#endif
#if defined(METALLICWORKFLOW) && defined(REFLECTIVITY) && defined(AOSTOREINMETALMAPRED)
vec3 ambientOcclusionColor;
#endif
#if DEBUGMODE>0
#ifdef METALLICWORKFLOW
#ifdef REFLECTIVITY
vec4 surfaceMetallicColorMap;
#endif
vec3 metallicF0;
#else
#ifdef REFLECTIVITY
vec4 surfaceReflectivityColorMap;
#endif
#endif
#endif
};
#define pbr_inline
reflectivityOutParams reflectivityBlock(
in vec4 reflectivityColor
#ifdef METALLICWORKFLOW
,in vec3 surfaceAlbedo
,in vec4 metallicReflectanceFactors
#endif
,in float baseDiffuseRoughness
#ifdef BASE_DIFFUSE_ROUGHNESS
,in float baseDiffuseRoughnessTexture
,in vec2 baseDiffuseRoughnessInfos
#endif
#ifdef REFLECTIVITY
,in vec3 reflectivityInfos
,in vec4 surfaceMetallicOrReflectivityColorMap
#endif
#if defined(METALLICWORKFLOW) && defined(REFLECTIVITY) && defined(AOSTOREINMETALMAPRED)
,in vec3 ambientOcclusionColorIn
#endif
#ifdef MICROSURFACEMAP
,in vec4 microSurfaceTexel
#endif
#ifdef DETAIL
,in vec4 detailColor
,in vec4 vDetailInfos
#endif
)
{reflectivityOutParams outParams;float microSurface=reflectivityColor.a;vec3 surfaceReflectivityColor=reflectivityColor.rgb;
#ifdef METALLICWORKFLOW
vec2 metallicRoughness=surfaceReflectivityColor.rg;float ior=surfaceReflectivityColor.b;
#ifdef REFLECTIVITY
#if DEBUGMODE>0
outParams.surfaceMetallicColorMap=surfaceMetallicOrReflectivityColorMap;
#endif
#ifdef AOSTOREINMETALMAPRED
vec3 aoStoreInMetalMap=vec3(surfaceMetallicOrReflectivityColorMap.r,surfaceMetallicOrReflectivityColorMap.r,surfaceMetallicOrReflectivityColorMap.r);outParams.ambientOcclusionColor=mix(ambientOcclusionColorIn,aoStoreInMetalMap,reflectivityInfos.z);
#endif
#ifdef METALLNESSSTOREINMETALMAPBLUE
metallicRoughness.r*=surfaceMetallicOrReflectivityColorMap.b;
#else
metallicRoughness.r*=surfaceMetallicOrReflectivityColorMap.r;
#endif
#ifdef ROUGHNESSSTOREINMETALMAPALPHA
metallicRoughness.g*=surfaceMetallicOrReflectivityColorMap.a;
#else
#ifdef ROUGHNESSSTOREINMETALMAPGREEN
metallicRoughness.g*=surfaceMetallicOrReflectivityColorMap.g;
#endif
#endif
#endif
#ifdef DETAIL
float detailRoughness=mix(0.5,detailColor.b,vDetailInfos.w);float loLerp=mix(0.,metallicRoughness.g,detailRoughness*2.);float hiLerp=mix(metallicRoughness.g,1.,(detailRoughness-0.5)*2.);metallicRoughness.g=mix(loLerp,hiLerp,step(detailRoughness,0.5));
#endif
#ifdef MICROSURFACEMAP
metallicRoughness.g*=microSurfaceTexel.r;
#endif
#define CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS
microSurface=1.0-metallicRoughness.g;vec3 baseColor=surfaceAlbedo;outParams.metallic=metallicRoughness.r;outParams.specularWeight=metallicReflectanceFactors.a;float dielectricF0=reflectivityColor.a*outParams.specularWeight;surfaceReflectivityColor=metallicReflectanceFactors.rgb;
#if DEBUGMODE>0
outParams.metallicF0=vec3(dielectricF0)*surfaceReflectivityColor;
#endif
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
outParams.surfaceAlbedo=baseColor.rgb*(vec3(1.0)-vec3(dielectricF0)*surfaceReflectivityColor)*(1.0-outParams.metallic);
#else
outParams.surfaceAlbedo=baseColor.rgb;
#endif
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
{vec3 reflectivityColor=mix(dielectricF0*surfaceReflectivityColor,baseColor.rgb,outParams.metallic);outParams.reflectanceF0=max(reflectivityColor.r,max(reflectivityColor.g,reflectivityColor.b));}
#else
#if DIELECTRIC_SPECULAR_MODEL==DIELECTRIC_SPECULAR_MODEL_GLTF
float maxF0=max(surfaceReflectivityColor.r,max(surfaceReflectivityColor.g,surfaceReflectivityColor.b));outParams.reflectanceF0=mix(dielectricF0*maxF0,1.0,outParams.metallic);
#else
outParams.reflectanceF0=mix(dielectricF0,1.0,outParams.metallic);
#endif
#endif
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
outParams.reflectanceF90=vec3(outParams.specularWeight);float f90Scale=1.0;
#else
float f90Scale=clamp(2.0*(ior-1.0),0.0,1.0);outParams.reflectanceF90=vec3(mix(outParams.specularWeight*f90Scale,1.0,outParams.metallic));
#endif
outParams.dielectricColorF0=vec3(dielectricF0*surfaceReflectivityColor);vec3 metallicColorF0=baseColor.rgb;outParams.colorReflectanceF0=mix(outParams.dielectricColorF0,metallicColorF0,outParams.metallic);
#if (DIELECTRIC_SPECULAR_MODEL==DIELECTRIC_SPECULAR_MODEL_OPENPBR)
vec3 dielectricColorF90=surfaceReflectivityColor*vec3(outParams.specularWeight)*vec3(f90Scale);
#else
vec3 dielectricColorF90=vec3(outParams.specularWeight*f90Scale);
#endif
#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)
vec3 conductorColorF90=surfaceReflectivityColor;
#else
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
vec3 conductorColorF90=outParams.reflectanceF90;
#else
vec3 conductorColorF90=vec3(1.0);
#endif
#endif
outParams.colorReflectanceF90=mix(dielectricColorF90,conductorColorF90,outParams.metallic);
#else
#ifdef REFLECTIVITY
surfaceReflectivityColor*=surfaceMetallicOrReflectivityColorMap.rgb;
#if DEBUGMODE>0
outParams.surfaceReflectivityColorMap=surfaceMetallicOrReflectivityColorMap;
#endif
#ifdef MICROSURFACEFROMREFLECTIVITYMAP
microSurface*=surfaceMetallicOrReflectivityColorMap.a;microSurface*=reflectivityInfos.z;
#else
#ifdef MICROSURFACEAUTOMATIC
microSurface*=computeDefaultMicroSurface(microSurface,surfaceReflectivityColor);
#endif
#ifdef MICROSURFACEMAP
microSurface*=microSurfaceTexel.r;
#endif
#define CUSTOM_FRAGMENT_UPDATE_MICROSURFACE
#endif
#endif
outParams.colorReflectanceF0=surfaceReflectivityColor;outParams.reflectanceF0=max(surfaceReflectivityColor.r,max(surfaceReflectivityColor.g,surfaceReflectivityColor.b));outParams.reflectanceF90=vec3(1.0);
#if (DIELECTRIC_SPECULAR_MODEL==DIELECTRIC_SPECULAR_MODEL_OPENPBR)
outParams.colorReflectanceF90=surfaceReflectivityColor;
#else
outParams.colorReflectanceF90=vec3(1.0);
#endif
#endif
microSurface=saturate(microSurface);float roughness=1.-microSurface;float diffuseRoughness=baseDiffuseRoughness;
#ifdef BASE_DIFFUSE_ROUGHNESS
diffuseRoughness*=baseDiffuseRoughnessTexture*baseDiffuseRoughnessInfos.y;
#endif
outParams.microSurface=microSurface;outParams.roughness=roughness;outParams.diffuseRoughness=diffuseRoughness;return outParams;}
`;N.IncludesShadersStore[qn]||(N.IncludesShadersStore[qn]=mu);const Zm={name:qn,shader:mu},jn="pbrBlockAmbientOcclusion",gu=`struct ambientOcclusionOutParams
{vec3 ambientOcclusionColor;
#if DEBUGMODE>0 && defined(AMBIENT)
vec3 ambientOcclusionColorMap;
#endif
};ambientOcclusionOutParams ambientOcclusionBlock(
#ifdef AMBIENT
in vec3 ambientOcclusionColorMap_,
in vec4 vAmbientInfos
#endif
)
{ambientOcclusionOutParams outParams;vec3 ambientOcclusionColor=vec3(1.,1.,1.);
#ifdef AMBIENT
vec3 ambientOcclusionColorMap=ambientOcclusionColorMap_*vAmbientInfos.y;
#ifdef AMBIENTINGRAYSCALE
ambientOcclusionColorMap=vec3(ambientOcclusionColorMap.r,ambientOcclusionColorMap.r,ambientOcclusionColorMap.r);
#endif
ambientOcclusionColor=mix(ambientOcclusionColor,ambientOcclusionColorMap,vAmbientInfos.z);
#if DEBUGMODE>0
outParams.ambientOcclusionColorMap=ambientOcclusionColorMap;
#endif
#endif
outParams.ambientOcclusionColor=ambientOcclusionColor;return outParams;}
`;N.IncludesShadersStore[jn]||(N.IncludesShadersStore[jn]=gu);const Jm={name:jn,shader:gu},Zn="pbrBlockAlphaFresnel",pu=`#ifdef ALPHAFRESNEL
#if defined(ALPHATEST) || defined(ALPHABLEND)
struct alphaFresnelOutParams
{float alpha;};
#define pbr_inline
alphaFresnelOutParams alphaFresnelBlock(
in vec3 normalW,
in vec3 viewDirectionW,
in float alpha,
in float microSurface
)
{alphaFresnelOutParams outParams;float opacityPerceptual=alpha;
#ifdef LINEARALPHAFRESNEL
float opacity0=opacityPerceptual;
#else
float opacity0=opacityPerceptual*opacityPerceptual;
#endif
float opacity90=fresnelGrazingReflectance(opacity0);vec3 normalForward=faceforward(normalW,-viewDirectionW,normalW);outParams.alpha=getReflectanceFromAnalyticalBRDFLookup_Jones(saturate(dot(viewDirectionW,normalForward)),vec3(opacity0),vec3(opacity90),sqrt(microSurface)).x;
#ifdef ALPHATEST
if (outParams.alpha<ALPHATESTVALUE)
discard;
#ifndef ALPHABLEND
outParams.alpha=1.0;
#endif
#endif
return outParams;}
#endif
#endif
`;N.IncludesShadersStore[Zn]||(N.IncludesShadersStore[Zn]=pu);const $m={name:Zn,shader:pu},Jn="pbrBlockAnisotropic",Eu=`#ifdef ANISOTROPIC
struct anisotropicOutParams
{float anisotropy;vec3 anisotropicTangent;vec3 anisotropicBitangent;vec3 anisotropicNormal;
#if DEBUGMODE>0 && defined(ANISOTROPIC_TEXTURE)
vec3 anisotropyMapData;
#endif
};
#define pbr_inline
anisotropicOutParams anisotropicBlock(
in vec3 vAnisotropy,
in float roughness,
#ifdef ANISOTROPIC_TEXTURE
in vec3 anisotropyMapData,
#endif
in mat3 TBN,
in vec3 normalW,
in vec3 viewDirectionW
)
{anisotropicOutParams outParams;float anisotropy=vAnisotropy.b;vec3 anisotropyDirection=vec3(vAnisotropy.xy,0.);
#ifdef ANISOTROPIC_TEXTURE
anisotropy*=anisotropyMapData.b;
#if DEBUGMODE>0
outParams.anisotropyMapData=anisotropyMapData;
#endif
anisotropyMapData.rg=anisotropyMapData.rg*2.0-1.0;
#ifdef ANISOTROPIC_LEGACY
anisotropyDirection.rg*=anisotropyMapData.rg;
#else
anisotropyDirection.xy=mat2(anisotropyDirection.x,anisotropyDirection.y,-anisotropyDirection.y,anisotropyDirection.x)*normalize(anisotropyMapData.rg);
#endif
#endif
mat3 anisoTBN=mat3(normalize(TBN[0]),normalize(TBN[1]),normalize(TBN[2]));vec3 anisotropicTangent=normalize(anisoTBN*anisotropyDirection);vec3 anisotropicBitangent=normalize(cross(anisoTBN[2],anisotropicTangent));outParams.anisotropy=anisotropy;outParams.anisotropicTangent=anisotropicTangent;outParams.anisotropicBitangent=anisotropicBitangent;outParams.anisotropicNormal=getAnisotropicBentNormals(anisotropicTangent,anisotropicBitangent,normalW,viewDirectionW,anisotropy,roughness);return outParams;}
#endif
`;N.IncludesShadersStore[Jn]||(N.IncludesShadersStore[Jn]=Eu);const eg={name:Jn,shader:Eu},$n="pbrBlockReflection",Tu=`#ifdef REFLECTION
struct reflectionOutParams
{vec4 environmentRadiance;vec3 environmentIrradiance;
#ifdef REFLECTIONMAP_3D
vec3 reflectionCoords;
#else
vec2 reflectionCoords;
#endif
#ifdef SS_TRANSLUCENCY
#ifdef USESPHERICALFROMREFLECTIONMAP
#if !defined(NORMAL) || !defined(USESPHERICALINVERTEX)
vec3 irradianceVector;
#endif
#endif
#endif
};
#define pbr_inline
void createReflectionCoords(
in vec3 vPositionW,
in vec3 normalW,
#ifdef ANISOTROPIC
in anisotropicOutParams anisotropicOut,
#endif
#ifdef REFLECTIONMAP_3D
out vec3 reflectionCoords
#else
out vec2 reflectionCoords
#endif
)
{
#ifdef ANISOTROPIC
vec3 reflectionVector=computeReflectionCoords(vec4(vPositionW,1.0),anisotropicOut.anisotropicNormal);
#else
vec3 reflectionVector=computeReflectionCoords(vec4(vPositionW,1.0),normalW);
#endif
#ifdef REFLECTIONMAP_OPPOSITEZ
reflectionVector.z*=-1.0;
#endif
#ifdef REFLECTIONMAP_3D
reflectionCoords=reflectionVector;
#else
reflectionCoords=reflectionVector.xy;
#ifdef REFLECTIONMAP_PROJECTION
reflectionCoords/=reflectionVector.z;
#endif
reflectionCoords.y=1.0-reflectionCoords.y;
#endif
}
#define pbr_inline
#define inline
void sampleReflectionTexture(
in float alphaG,
in vec3 vReflectionMicrosurfaceInfos,
in vec2 vReflectionInfos,
in vec3 vReflectionColor,
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
in float NdotVUnclamped,
#endif
#ifdef LINEARSPECULARREFLECTION
in float roughness,
#endif
#ifdef REFLECTIONMAP_3D
in samplerCube reflectionSampler,
const vec3 reflectionCoords,
#else
in sampler2D reflectionSampler,
const vec2 reflectionCoords,
#endif
#ifndef LODBASEDMICROSFURACE
#ifdef REFLECTIONMAP_3D
in samplerCube reflectionSamplerLow,
in samplerCube reflectionSamplerHigh,
#else
in sampler2D reflectionSamplerLow,
in sampler2D reflectionSamplerHigh,
#endif
#endif
#ifdef REALTIME_FILTERING
in vec2 vReflectionFilteringInfo,
#endif
out vec4 environmentRadiance
)
{
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
float reflectionLOD=getLodFromAlphaG(vReflectionMicrosurfaceInfos.x,alphaG,NdotVUnclamped);
#elif defined(LINEARSPECULARREFLECTION)
float reflectionLOD=getLinearLodFromRoughness(vReflectionMicrosurfaceInfos.x,roughness);
#else
float reflectionLOD=getLodFromAlphaG(vReflectionMicrosurfaceInfos.x,alphaG);
#endif
#ifdef LODBASEDMICROSFURACE
reflectionLOD=reflectionLOD*vReflectionMicrosurfaceInfos.y+vReflectionMicrosurfaceInfos.z;
#ifdef LODINREFLECTIONALPHA
float automaticReflectionLOD=UNPACK_LOD(sampleReflection(reflectionSampler,reflectionCoords).a);float requestedReflectionLOD=max(automaticReflectionLOD,reflectionLOD);
#else
float requestedReflectionLOD=reflectionLOD;
#endif
#ifdef REALTIME_FILTERING
environmentRadiance=vec4(radiance(alphaG,reflectionSampler,reflectionCoords,vReflectionFilteringInfo),1.0);
#else
environmentRadiance=sampleReflectionLod(reflectionSampler,reflectionCoords,reflectionLOD);
#endif
#else
float lodReflectionNormalized=saturate(reflectionLOD/log2(vReflectionMicrosurfaceInfos.x));float lodReflectionNormalizedDoubled=lodReflectionNormalized*2.0;vec4 environmentMid=sampleReflection(reflectionSampler,reflectionCoords);if (lodReflectionNormalizedDoubled<1.0){environmentRadiance=mix(
sampleReflection(reflectionSamplerHigh,reflectionCoords),
environmentMid,
lodReflectionNormalizedDoubled
);} else {environmentRadiance=mix(
environmentMid,
sampleReflection(reflectionSamplerLow,reflectionCoords),
lodReflectionNormalizedDoubled-1.0
);}
#endif
#ifdef RGBDREFLECTION
environmentRadiance.rgb=fromRGBD(environmentRadiance);
#endif
#ifdef GAMMAREFLECTION
environmentRadiance.rgb=toLinearSpace(environmentRadiance.rgb);
#endif
environmentRadiance.rgb*=vReflectionInfos.x;environmentRadiance.rgb*=vReflectionColor.rgb;}
#define pbr_inline
#define inline
reflectionOutParams reflectionBlock(
in vec3 vPositionW
,in vec3 normalW
,in float alphaG
,in vec3 vReflectionMicrosurfaceInfos
,in vec2 vReflectionInfos
,in vec3 vReflectionColor
#ifdef ANISOTROPIC
,in anisotropicOutParams anisotropicOut
#endif
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
,in float NdotVUnclamped
#endif
#ifdef LINEARSPECULARREFLECTION
,in float roughness
#endif
#ifdef REFLECTIONMAP_3D
,in samplerCube reflectionSampler
#else
,in sampler2D reflectionSampler
#endif
#if defined(NORMAL) && defined(USESPHERICALINVERTEX)
,in vec3 vEnvironmentIrradiance
#endif
#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defined(USEIRRADIANCEMAP) && defined(REFLECTIONMAP_3D))
,in mat4 reflectionMatrix
#endif
#ifdef USEIRRADIANCEMAP
#ifdef REFLECTIONMAP_3D
,in samplerCube irradianceSampler
#else
,in sampler2D irradianceSampler
#endif
#ifdef USE_IRRADIANCE_DOMINANT_DIRECTION
,in vec3 reflectionDominantDirection
#endif
#endif
#ifndef LODBASEDMICROSFURACE
#ifdef REFLECTIONMAP_3D
,in samplerCube reflectionSamplerLow
,in samplerCube reflectionSamplerHigh
#else
,in sampler2D reflectionSamplerLow
,in sampler2D reflectionSamplerHigh
#endif
#endif
#ifdef REALTIME_FILTERING
,in vec2 vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,in sampler2D icdfSampler
#endif
#endif
,in vec3 viewDirectionW
,in float diffuseRoughness
,in vec3 surfaceAlbedo
)
{reflectionOutParams outParams;vec4 environmentRadiance=vec4(0.,0.,0.,0.);
#ifdef REFLECTIONMAP_3D
vec3 reflectionCoords=vec3(0.);
#else
vec2 reflectionCoords=vec2(0.);
#endif
createReflectionCoords(
vPositionW,
normalW,
#ifdef ANISOTROPIC
anisotropicOut,
#endif
reflectionCoords
);sampleReflectionTexture(
alphaG,
vReflectionMicrosurfaceInfos,
vReflectionInfos,
vReflectionColor,
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
NdotVUnclamped,
#endif
#ifdef LINEARSPECULARREFLECTION
roughness,
#endif
#ifdef REFLECTIONMAP_3D
reflectionSampler,
reflectionCoords,
#else
reflectionSampler,
reflectionCoords,
#endif
#ifndef LODBASEDMICROSFURACE
reflectionSamplerLow,
reflectionSamplerHigh,
#endif
#ifdef REALTIME_FILTERING
vReflectionFilteringInfo,
#endif
environmentRadiance
);vec3 environmentIrradiance=vec3(0.,0.,0.);
#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defined(USEIRRADIANCEMAP) && defined(REFLECTIONMAP_3D))
#ifdef ANISOTROPIC
vec3 irradianceVector=vec3(reflectionMatrix*vec4(anisotropicOut.anisotropicNormal,0)).xyz;
#else
vec3 irradianceVector=vec3(reflectionMatrix*vec4(normalW,0)).xyz;
#endif
vec3 irradianceView=vec3(reflectionMatrix*vec4(viewDirectionW,0)).xyz;
#if !defined(USE_IRRADIANCE_DOMINANT_DIRECTION) && !defined(REALTIME_FILTERING)
#if BASE_DIFFUSE_MODEL != BRDF_DIFFUSE_MODEL_LAMBERT && BASE_DIFFUSE_MODEL != BRDF_DIFFUSE_MODEL_LEGACY
float NdotV=max(dot(normalW,viewDirectionW),0.0);irradianceVector=mix(irradianceVector,irradianceView,(0.5*(1.0-NdotV))*diffuseRoughness);
#endif
#endif
#ifdef REFLECTIONMAP_OPPOSITEZ
irradianceVector.z*=-1.0;irradianceView.z*=-1.0;
#endif
#ifdef INVERTCUBICMAP
irradianceVector.y*=-1.0;irradianceView.y*=-1.0;
#endif
#endif
#ifdef USESPHERICALFROMREFLECTIONMAP
#if defined(NORMAL) && defined(USESPHERICALINVERTEX)
environmentIrradiance=vEnvironmentIrradiance;
#else
#if defined(REALTIME_FILTERING)
environmentIrradiance=irradiance(reflectionSampler,irradianceVector,vReflectionFilteringInfo,diffuseRoughness,surfaceAlbedo,irradianceView
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
);
#else
environmentIrradiance=computeEnvironmentIrradiance(irradianceVector);
#endif
#ifdef SS_TRANSLUCENCY
outParams.irradianceVector=irradianceVector;
#endif
#endif
#elif defined(USEIRRADIANCEMAP)
#ifdef REFLECTIONMAP_3D
vec4 environmentIrradiance4=sampleReflection(irradianceSampler,irradianceVector);
#else
vec4 environmentIrradiance4=sampleReflection(irradianceSampler,reflectionCoords);
#endif
environmentIrradiance=environmentIrradiance4.rgb;
#ifdef RGBDREFLECTION
environmentIrradiance.rgb=fromRGBD(environmentIrradiance4);
#endif
#ifdef GAMMAREFLECTION
environmentIrradiance.rgb=toLinearSpace(environmentIrradiance.rgb);
#endif
#ifdef USE_IRRADIANCE_DOMINANT_DIRECTION
vec3 Ls=normalize(reflectionDominantDirection);float NoL=dot(irradianceVector,Ls);float NoV=dot(irradianceVector,irradianceView);vec3 diffuseRoughnessTerm=vec3(1.0);
#if BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_EON
float LoV=dot (Ls,irradianceView);float mag=length(reflectionDominantDirection)*2.0;vec3 clampedAlbedo=clamp(surfaceAlbedo,vec3(0.1),vec3(1.0));diffuseRoughnessTerm=diffuseBRDF_EON(clampedAlbedo,diffuseRoughness,NoL,NoV,LoV)*PI;diffuseRoughnessTerm=diffuseRoughnessTerm/clampedAlbedo;diffuseRoughnessTerm=mix(vec3(1.0),diffuseRoughnessTerm,sqrt(clamp(mag*NoV,0.0,1.0)));
#elif BASE_DIFFUSE_MODEL==BRDF_DIFFUSE_MODEL_BURLEY
vec3 H=(irradianceView+Ls)*0.5;float VoH=dot(irradianceView,H);diffuseRoughnessTerm=vec3(diffuseBRDF_Burley(NoL,NoV,VoH,diffuseRoughness)*PI);
#endif
environmentIrradiance=environmentIrradiance.rgb*diffuseRoughnessTerm;
#endif
#endif
environmentIrradiance*=vReflectionColor.rgb*vReflectionInfos.x;
#ifdef MIX_IBL_RADIANCE_WITH_IRRADIANCE
outParams.environmentRadiance=vec4(mix(environmentRadiance.rgb,environmentIrradiance,alphaG),environmentRadiance.a);
#else
outParams.environmentRadiance=environmentRadiance;
#endif
outParams.environmentIrradiance=environmentIrradiance;outParams.reflectionCoords=reflectionCoords;return outParams;}
#endif
`;N.IncludesShadersStore[$n]||(N.IncludesShadersStore[$n]=Tu);const tg={name:$n,shader:Tu},er="pbrBlockSheen",Au=`#ifdef SHEEN
struct sheenOutParams
{float sheenIntensity;vec3 sheenColor;float sheenRoughness;
#ifdef SHEEN_LINKWITHALBEDO
vec3 surfaceAlbedo;
#endif
#if defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)
float sheenAlbedoScaling;
#endif
#if defined(REFLECTION) && defined(ENVIRONMENTBRDF)
vec3 finalSheenRadianceScaled;
#endif
#if DEBUGMODE>0
#ifdef SHEEN_TEXTURE
vec4 sheenMapData;
#endif
#if defined(REFLECTION) && defined(ENVIRONMENTBRDF)
vec3 sheenEnvironmentReflectance;
#endif
#endif
};
#define pbr_inline
#define inline
sheenOutParams sheenBlock(
in vec4 vSheenColor
#ifdef SHEEN_ROUGHNESS
,in float vSheenRoughness
#if defined(SHEEN_TEXTURE_ROUGHNESS) && !defined(SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE)
,in vec4 sheenMapRoughnessData
#endif
#endif
,in float roughness
#ifdef SHEEN_TEXTURE
,in vec4 sheenMapData
,in float sheenMapLevel
#endif
,in float reflectance
#ifdef SHEEN_LINKWITHALBEDO
,in vec3 baseColor
,in vec3 surfaceAlbedo
#endif
#ifdef ENVIRONMENTBRDF
,in float NdotV
,in vec3 environmentBrdf
#endif
#if defined(REFLECTION) && defined(ENVIRONMENTBRDF)
,in vec2 AARoughnessFactors
,in vec3 vReflectionMicrosurfaceInfos
,in vec2 vReflectionInfos
,in vec3 vReflectionColor
,in vec4 vLightingIntensity
#ifdef REFLECTIONMAP_3D
,in samplerCube reflectionSampler
,in vec3 reflectionCoords
#else
,in sampler2D reflectionSampler
,in vec2 reflectionCoords
#endif
,in float NdotVUnclamped
#ifndef LODBASEDMICROSFURACE
#ifdef REFLECTIONMAP_3D
,in samplerCube reflectionSamplerLow
,in samplerCube reflectionSamplerHigh
#else
,in sampler2D reflectionSamplerLow
,in sampler2D reflectionSamplerHigh
#endif
#endif
#ifdef REALTIME_FILTERING
,in vec2 vReflectionFilteringInfo
#endif
#if !defined(REFLECTIONMAP_SKYBOX) && defined(RADIANCEOCCLUSION)
,in float seo
#endif
#if !defined(REFLECTIONMAP_SKYBOX) && defined(HORIZONOCCLUSION) && defined(BUMP) && defined(REFLECTIONMAP_3D)
,in float eho
#endif
#endif
)
{sheenOutParams outParams;float sheenIntensity=vSheenColor.a;
#ifdef SHEEN_TEXTURE
#if DEBUGMODE>0
outParams.sheenMapData=sheenMapData;
#endif
#endif
#ifdef SHEEN_LINKWITHALBEDO
float sheenFactor=pow5(1.0-sheenIntensity);vec3 sheenColor=baseColor.rgb*(1.0-sheenFactor);float sheenRoughness=sheenIntensity;outParams.surfaceAlbedo=surfaceAlbedo*sheenFactor;
#ifdef SHEEN_TEXTURE
sheenIntensity*=sheenMapData.a;
#endif
#else
vec3 sheenColor=vSheenColor.rgb;
#ifdef SHEEN_TEXTURE
#ifdef SHEEN_GAMMATEXTURE
sheenColor.rgb*=toLinearSpace(sheenMapData.rgb);
#else
sheenColor.rgb*=sheenMapData.rgb;
#endif
sheenColor.rgb*=sheenMapLevel;
#endif
#ifdef SHEEN_ROUGHNESS
float sheenRoughness=vSheenRoughness;
#ifdef SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE
#if defined(SHEEN_TEXTURE)
sheenRoughness*=sheenMapData.a;
#endif
#elif defined(SHEEN_TEXTURE_ROUGHNESS)
sheenRoughness*=sheenMapRoughnessData.a;
#endif
#else
float sheenRoughness=roughness;
#ifdef SHEEN_TEXTURE
sheenIntensity*=sheenMapData.a;
#endif
#endif
#if !defined(SHEEN_ALBEDOSCALING)
sheenIntensity*=(1.-reflectance);
#endif
sheenColor*=sheenIntensity;
#endif
#ifdef ENVIRONMENTBRDF
/*#ifdef SHEEN_SOFTER
vec3 environmentSheenBrdf=vec3(0.,0.,getBRDFLookupCharlieSheen(NdotV,sheenRoughness));
#else*/
#ifdef SHEEN_ROUGHNESS
vec3 environmentSheenBrdf=getBRDFLookup(NdotV,sheenRoughness);
#else
vec3 environmentSheenBrdf=environmentBrdf;
#endif
/*#endif*/
#endif
#if defined(REFLECTION) && defined(ENVIRONMENTBRDF)
float sheenAlphaG=convertRoughnessToAverageSlope(sheenRoughness);
#ifdef SPECULARAA
sheenAlphaG+=AARoughnessFactors.y;
#endif
vec4 environmentSheenRadiance=vec4(0.,0.,0.,0.);sampleReflectionTexture(
sheenAlphaG,
vReflectionMicrosurfaceInfos,
vReflectionInfos,
vReflectionColor,
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
NdotVUnclamped,
#endif
#ifdef LINEARSPECULARREFLECTION
sheenRoughness,
#endif
reflectionSampler,
reflectionCoords,
#ifndef LODBASEDMICROSFURACE
reflectionSamplerLow,
reflectionSamplerHigh,
#endif
#ifdef REALTIME_FILTERING
vReflectionFilteringInfo,
#endif
environmentSheenRadiance
);vec3 sheenEnvironmentReflectance=getSheenReflectanceFromBRDFLookup(sheenColor,environmentSheenBrdf);
#if !defined(REFLECTIONMAP_SKYBOX) && defined(RADIANCEOCCLUSION)
sheenEnvironmentReflectance*=seo;
#endif
#if !defined(REFLECTIONMAP_SKYBOX) && defined(HORIZONOCCLUSION) && defined(BUMP) && defined(REFLECTIONMAP_3D)
sheenEnvironmentReflectance*=eho;
#endif
#if DEBUGMODE>0
outParams.sheenEnvironmentReflectance=sheenEnvironmentReflectance;
#endif
outParams.finalSheenRadianceScaled=
environmentSheenRadiance.rgb *
sheenEnvironmentReflectance *
vLightingIntensity.z;
#endif
#if defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)
outParams.sheenAlbedoScaling=1.0-sheenIntensity*max(max(sheenColor.r,sheenColor.g),sheenColor.b)*environmentSheenBrdf.b;
#endif
outParams.sheenIntensity=sheenIntensity;outParams.sheenColor=sheenColor;outParams.sheenRoughness=sheenRoughness;return outParams;}
#endif
`;N.IncludesShadersStore[er]||(N.IncludesShadersStore[er]=Au);const ig={name:er,shader:Au},tr="pbrBlockClearcoat",Iu=`struct clearcoatOutParams
{vec3 specularEnvironmentR0;float conservationFactor;vec3 clearCoatNormalW;vec2 clearCoatAARoughnessFactors;float clearCoatIntensity;float clearCoatRoughness;
#ifdef REFLECTION
vec3 finalClearCoatRadianceScaled;
#endif
#ifdef CLEARCOAT_TINT
vec3 absorption;float clearCoatNdotVRefract;vec3 clearCoatColor;float clearCoatThickness;
#endif
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
vec3 energyConservationFactorClearCoat;
#endif
#if DEBUGMODE>0
#ifdef CLEARCOAT_BUMP
mat3 TBNClearCoat;
#endif
#ifdef CLEARCOAT_TEXTURE
vec2 clearCoatMapData;
#endif
#if defined(CLEARCOAT_TINT) && defined(CLEARCOAT_TINT_TEXTURE)
vec4 clearCoatTintMapData;
#endif
#ifdef REFLECTION
vec4 environmentClearCoatRadiance;vec3 clearCoatEnvironmentReflectance;
#endif
float clearCoatNdotV;
#endif
};
#ifdef CLEARCOAT
#define pbr_inline
#define inline
clearcoatOutParams clearcoatBlock(
in vec3 vPositionW
,in vec3 geometricNormalW
,in vec3 viewDirectionW
,in vec2 vClearCoatParams
#if defined(CLEARCOAT_TEXTURE_ROUGHNESS) && !defined(CLEARCOAT_TEXTURE_ROUGHNESS_IDENTICAL) && !defined(CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE)
,in vec4 clearCoatMapRoughnessData
#endif
,in vec3 specularEnvironmentR0
#ifdef CLEARCOAT_TEXTURE
,in vec2 clearCoatMapData
#endif
#ifdef CLEARCOAT_TINT
,in vec4 vClearCoatTintParams
,in float clearCoatColorAtDistance
,in vec4 vClearCoatRefractionParams
#ifdef CLEARCOAT_TINT_TEXTURE
,in vec4 clearCoatTintMapData
#endif
#endif
#ifdef CLEARCOAT_BUMP
,in vec2 vClearCoatBumpInfos
,in vec4 clearCoatBumpMapData
,in vec2 vClearCoatBumpUV
#if defined(TANGENT) && defined(NORMAL)
,in mat3 vTBN
#else
,in vec2 vClearCoatTangentSpaceParams
#endif
#ifdef OBJECTSPACE_NORMALMAP
,in mat4 normalMatrix
#endif
#endif
#if defined(FORCENORMALFORWARD) && defined(NORMAL)
,in vec3 faceNormal
#endif
#ifdef REFLECTION
,in vec3 vReflectionMicrosurfaceInfos
,in vec2 vReflectionInfos
,in vec3 vReflectionColor
,in vec4 vLightingIntensity
#ifdef REFLECTIONMAP_3D
,in samplerCube reflectionSampler
#else
,in sampler2D reflectionSampler
#endif
#ifndef LODBASEDMICROSFURACE
#ifdef REFLECTIONMAP_3D
,in samplerCube reflectionSamplerLow
,in samplerCube reflectionSamplerHigh
#else
,in sampler2D reflectionSamplerLow
,in sampler2D reflectionSamplerHigh
#endif
#endif
#ifdef REALTIME_FILTERING
,in vec2 vReflectionFilteringInfo
#endif
#endif
#if defined(CLEARCOAT_BUMP) || defined(TWOSIDEDLIGHTING)
,in float frontFacingMultiplier
#endif
)
{clearcoatOutParams outParams;float clearCoatIntensity=vClearCoatParams.x;float clearCoatRoughness=vClearCoatParams.y;
#ifdef CLEARCOAT_TEXTURE
clearCoatIntensity*=clearCoatMapData.x;
#ifdef CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE
clearCoatRoughness*=clearCoatMapData.y;
#endif
#if DEBUGMODE>0
outParams.clearCoatMapData=clearCoatMapData;
#endif
#endif
#if defined(CLEARCOAT_TEXTURE_ROUGHNESS) && !defined(CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE)
clearCoatRoughness*=clearCoatMapRoughnessData.y;
#endif
outParams.clearCoatIntensity=clearCoatIntensity;outParams.clearCoatRoughness=clearCoatRoughness;
#ifdef CLEARCOAT_TINT
vec3 clearCoatColor=vClearCoatTintParams.rgb;float clearCoatThickness=vClearCoatTintParams.a;
#ifdef CLEARCOAT_TINT_TEXTURE
#ifdef CLEARCOAT_TINT_GAMMATEXTURE
clearCoatColor*=toLinearSpace(clearCoatTintMapData.rgb);
#else
clearCoatColor*=clearCoatTintMapData.rgb;
#endif
clearCoatThickness*=clearCoatTintMapData.a;
#if DEBUGMODE>0
outParams.clearCoatTintMapData=clearCoatTintMapData;
#endif
#endif
outParams.clearCoatColor=computeColorAtDistanceInMedia(clearCoatColor,clearCoatColorAtDistance);outParams.clearCoatThickness=clearCoatThickness;
#endif
#ifdef CLEARCOAT_REMAP_F0
vec3 specularEnvironmentR0Updated=getR0RemappedForClearCoat(specularEnvironmentR0);
#else
vec3 specularEnvironmentR0Updated=specularEnvironmentR0;
#endif
outParams.specularEnvironmentR0=mix(specularEnvironmentR0,specularEnvironmentR0Updated,clearCoatIntensity);vec3 clearCoatNormalW=geometricNormalW;
#ifdef CLEARCOAT_BUMP
#ifdef NORMALXYSCALE
float clearCoatNormalScale=1.0;
#else
float clearCoatNormalScale=vClearCoatBumpInfos.y;
#endif
#if defined(TANGENT) && defined(NORMAL)
mat3 TBNClearCoat=vTBN;
#else
vec2 TBNClearCoatUV=vClearCoatBumpUV*frontFacingMultiplier;mat3 TBNClearCoat=cotangent_frame(clearCoatNormalW*clearCoatNormalScale,vPositionW,TBNClearCoatUV,vClearCoatTangentSpaceParams);
#endif
#if DEBUGMODE>0
outParams.TBNClearCoat=TBNClearCoat;
#endif
#ifdef OBJECTSPACE_NORMALMAP
clearCoatNormalW=normalize(clearCoatBumpMapData.xyz *2.0-1.0);clearCoatNormalW=normalize(mat3(normalMatrix)*clearCoatNormalW);
#else
clearCoatNormalW=perturbNormal(TBNClearCoat,clearCoatBumpMapData.xyz,vClearCoatBumpInfos.y);
#endif
#endif
#if defined(FORCENORMALFORWARD) && defined(NORMAL)
clearCoatNormalW*=sign(dot(clearCoatNormalW,faceNormal));
#endif
#if defined(TWOSIDEDLIGHTING) && defined(NORMAL)
clearCoatNormalW=clearCoatNormalW*frontFacingMultiplier;
#endif
outParams.clearCoatNormalW=clearCoatNormalW;outParams.clearCoatAARoughnessFactors=getAARoughnessFactors(clearCoatNormalW.xyz);float clearCoatNdotVUnclamped=dot(clearCoatNormalW,viewDirectionW);float clearCoatNdotV=absEps(clearCoatNdotVUnclamped);
#if DEBUGMODE>0
outParams.clearCoatNdotV=clearCoatNdotV;
#endif
#ifdef CLEARCOAT_TINT
vec3 clearCoatVRefract=refract(-viewDirectionW,clearCoatNormalW,vClearCoatRefractionParams.y);outParams.clearCoatNdotVRefract=absEps(dot(clearCoatNormalW,clearCoatVRefract));
#endif
#if defined(ENVIRONMENTBRDF) && (!defined(REFLECTIONMAP_SKYBOX) || defined(MS_BRDF_ENERGY_CONSERVATION))
vec3 environmentClearCoatBrdf=getBRDFLookup(clearCoatNdotV,clearCoatRoughness);
#endif
#if defined(REFLECTION)
float clearCoatAlphaG=convertRoughnessToAverageSlope(clearCoatRoughness);
#ifdef SPECULARAA
clearCoatAlphaG+=outParams.clearCoatAARoughnessFactors.y;
#endif
vec4 environmentClearCoatRadiance=vec4(0.,0.,0.,0.);vec3 clearCoatReflectionVector=computeReflectionCoords(vec4(vPositionW,1.0),clearCoatNormalW);
#ifdef REFLECTIONMAP_OPPOSITEZ
clearCoatReflectionVector.z*=-1.0;
#endif
#ifdef REFLECTIONMAP_3D
vec3 clearCoatReflectionCoords=clearCoatReflectionVector;
#else
vec2 clearCoatReflectionCoords=clearCoatReflectionVector.xy;
#ifdef REFLECTIONMAP_PROJECTION
clearCoatReflectionCoords/=clearCoatReflectionVector.z;
#endif
clearCoatReflectionCoords.y=1.0-clearCoatReflectionCoords.y;
#endif
sampleReflectionTexture(
clearCoatAlphaG,
vReflectionMicrosurfaceInfos,
vReflectionInfos,
vReflectionColor,
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
clearCoatNdotVUnclamped,
#endif
#ifdef LINEARSPECULARREFLECTION
clearCoatRoughness,
#endif
reflectionSampler,
clearCoatReflectionCoords,
#ifndef LODBASEDMICROSFURACE
reflectionSamplerLow,
reflectionSamplerHigh,
#endif
#ifdef REALTIME_FILTERING
vReflectionFilteringInfo,
#endif
environmentClearCoatRadiance
);
#if DEBUGMODE>0
outParams.environmentClearCoatRadiance=environmentClearCoatRadiance;
#endif
#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)
vec3 clearCoatEnvironmentReflectance=getReflectanceFromBRDFLookup(vec3(vClearCoatRefractionParams.x),environmentClearCoatBrdf);
#ifdef HORIZONOCCLUSION
#ifdef BUMP
#ifdef REFLECTIONMAP_3D
float clearCoatEho=environmentHorizonOcclusion(-viewDirectionW,clearCoatNormalW,geometricNormalW);clearCoatEnvironmentReflectance*=clearCoatEho;
#endif
#endif
#endif
#else
vec3 clearCoatEnvironmentReflectance=getReflectanceFromAnalyticalBRDFLookup_Jones(clearCoatNdotV,vec3(1.),vec3(1.),sqrt(1.-clearCoatRoughness));
#endif
clearCoatEnvironmentReflectance*=clearCoatIntensity;
#if DEBUGMODE>0
outParams.clearCoatEnvironmentReflectance=clearCoatEnvironmentReflectance;
#endif
outParams.finalClearCoatRadianceScaled=
environmentClearCoatRadiance.rgb *
clearCoatEnvironmentReflectance *
vLightingIntensity.z;
#endif
#if defined(CLEARCOAT_TINT)
outParams.absorption=computeClearCoatAbsorption(outParams.clearCoatNdotVRefract,outParams.clearCoatNdotVRefract,outParams.clearCoatColor,clearCoatThickness,clearCoatIntensity);
#endif
float fresnelIBLClearCoat=fresnelSchlickGGX(clearCoatNdotV,vClearCoatRefractionParams.x,CLEARCOATREFLECTANCE90);fresnelIBLClearCoat*=clearCoatIntensity;outParams.conservationFactor=(1.-fresnelIBLClearCoat);
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
outParams.energyConservationFactorClearCoat=getEnergyConservationFactor(outParams.specularEnvironmentR0,environmentClearCoatBrdf);
#endif
return outParams;}
#endif
`;N.IncludesShadersStore[tr]||(N.IncludesShadersStore[tr]=Iu);const sg={name:tr,shader:Iu},ir="pbrBlockIridescence",Su=`struct iridescenceOutParams
{float iridescenceIntensity;float iridescenceIOR;float iridescenceThickness;vec3 specularEnvironmentR0;};
#ifdef IRIDESCENCE
#define pbr_inline
#define inline
iridescenceOutParams iridescenceBlock(
in vec4 vIridescenceParams
,in float viewAngle
,in vec3 specularEnvironmentR0
#ifdef IRIDESCENCE_TEXTURE
,in vec2 iridescenceMapData
#endif
#ifdef IRIDESCENCE_THICKNESS_TEXTURE
,in vec2 iridescenceThicknessMapData
#endif
#ifdef CLEARCOAT
,in float NdotVUnclamped
,in vec2 vClearCoatParams
#ifdef CLEARCOAT_TEXTURE
,in vec2 clearCoatMapData
#endif
#endif
)
{iridescenceOutParams outParams;float iridescenceIntensity=vIridescenceParams.x;float iridescenceIOR=vIridescenceParams.y;float iridescenceThicknessMin=vIridescenceParams.z;float iridescenceThicknessMax=vIridescenceParams.w;float iridescenceThicknessWeight=1.;
#ifdef IRIDESCENCE_TEXTURE
iridescenceIntensity*=iridescenceMapData.x;
#endif
#if defined(IRIDESCENCE_THICKNESS_TEXTURE)
iridescenceThicknessWeight=iridescenceThicknessMapData.g;
#endif
float iridescenceThickness=mix(iridescenceThicknessMin,iridescenceThicknessMax,iridescenceThicknessWeight);float topIor=1.; 
#ifdef CLEARCOAT
float clearCoatIntensity=vClearCoatParams.x;
#ifdef CLEARCOAT_TEXTURE
clearCoatIntensity*=clearCoatMapData.x;
#endif
topIor=mix(1.0,vClearCoatRefractionParams.w-1.,clearCoatIntensity);viewAngle=sqrt(1.0+square(1.0/topIor)*(square(NdotVUnclamped)-1.0));
#endif
vec3 iridescenceFresnel=evalIridescence(topIor,iridescenceIOR,viewAngle,iridescenceThickness,specularEnvironmentR0);outParams.specularEnvironmentR0=mix(specularEnvironmentR0,iridescenceFresnel,iridescenceIntensity);outParams.iridescenceIntensity=iridescenceIntensity;outParams.iridescenceThickness=iridescenceThickness;outParams.iridescenceIOR=iridescenceIOR;return outParams;}
#endif
`;N.IncludesShadersStore[ir]||(N.IncludesShadersStore[ir]=Su);const ng={name:ir,shader:Su},sr="pbrBlockSubSurface",vu=`#if defined(SS_REFRACTION) && (!defined(MULTIVIEW) || !defined(SS_REFRACTIONMAP_EYE_LAYERS))
#define refractionSampler2D sampler2D
#define refractionProjectionCoords(p,view,refractionMatrix) vec3(refractionMatrix*(view*vec4(p,1.0)))
#endif
struct subSurfaceOutParams
{vec3 specularEnvironmentReflectance;
#ifdef SS_REFRACTION
vec3 finalRefraction;vec3 surfaceAlbedo;
#ifdef SS_LINKREFRACTIONTOTRANSPARENCY
float alpha;
#endif
float refractionOpacity;
#endif
#ifdef SS_TRANSLUCENCY
vec3 transmittance;float translucencyIntensity;
#ifdef REFLECTION
vec3 refractionIrradiance;
#endif
#endif
#if DEBUGMODE>0
#ifdef SS_THICKNESSANDMASK_TEXTURE
vec4 thicknessMap;
#endif
#ifdef SS_REFRACTION
vec4 environmentRefraction;vec3 refractionTransmittance;
#endif
#endif
};
#ifdef SUBSURFACE
#ifdef SS_REFRACTION
#define pbr_inline
#define inline
vec4 sampleEnvironmentRefraction(
in float ior
,in float thickness
,in float refractionLOD
,in vec3 normalW
,in vec3 vPositionW
,in vec3 viewDirectionW
,in mat4 view
,in vec4 vRefractionInfos
,in mat4 refractionMatrix
,in vec4 vRefractionMicrosurfaceInfos
,in float alphaG
#ifdef SS_REFRACTIONMAP_3D
,in samplerCube refractionSampler
#ifndef LODBASEDMICROSFURACE
,in samplerCube refractionSamplerLow
,in samplerCube refractionSamplerHigh
#endif
#else
,in refractionSampler2D refractionSampler
#ifndef LODBASEDMICROSFURACE
,in sampler2D refractionSamplerLow
,in sampler2D refractionSamplerHigh
#endif
#endif
#ifdef ANISOTROPIC
,in anisotropicOutParams anisotropicOut
#endif
#ifdef REALTIME_FILTERING
,in vec2 vRefractionFilteringInfo
#endif
#ifdef SS_USE_LOCAL_REFRACTIONMAP_CUBIC
,in vec3 refractionPosition
,in vec3 refractionSize
#endif
) {vec4 environmentRefraction=vec4(0.,0.,0.,0.);
#ifdef ANISOTROPIC
vec3 refractionVector=refract(-viewDirectionW,anisotropicOut.anisotropicNormal,ior);
#else
vec3 refractionVector=refract(-viewDirectionW,normalW,ior);
#endif
#ifdef SS_REFRACTIONMAP_OPPOSITEZ
refractionVector.z*=-1.0;
#endif
#ifdef SS_REFRACTIONMAP_3D
#ifdef SS_USE_LOCAL_REFRACTIONMAP_CUBIC
refractionVector=parallaxCorrectNormal(vPositionW,refractionVector,refractionSize,refractionPosition);
#endif
refractionVector.y=refractionVector.y*vRefractionInfos.w;vec3 refractionCoords=refractionVector;refractionCoords=vec3(refractionMatrix*vec4(refractionCoords,0));
#else
#ifdef SS_USE_THICKNESS_AS_DEPTH
vec3 vRefractionUVW=refractionProjectionCoords(vPositionW+refractionVector*thickness,view,refractionMatrix);
#else
vec3 vRefractionUVW=refractionProjectionCoords(vPositionW+refractionVector*vRefractionInfos.z,view,refractionMatrix);
#endif
vec2 refractionCoords=vRefractionUVW.xy/vRefractionUVW.z;refractionCoords.y=1.0-refractionCoords.y;
#endif
#ifdef LODBASEDMICROSFURACE
refractionLOD=refractionLOD*vRefractionMicrosurfaceInfos.y+vRefractionMicrosurfaceInfos.z;
#ifdef SS_LODINREFRACTIONALPHA
float automaticRefractionLOD=UNPACK_LOD(sampleRefraction(refractionSampler,refractionCoords).a);float requestedRefractionLOD=max(automaticRefractionLOD,refractionLOD);
#else
float requestedRefractionLOD=refractionLOD;
#endif
#if defined(REALTIME_FILTERING) && defined(SS_REFRACTIONMAP_3D)
environmentRefraction=vec4(radiance(alphaG,refractionSampler,refractionCoords,vRefractionFilteringInfo),1.0);
#else
environmentRefraction=sampleRefractionLod(refractionSampler,refractionCoords,requestedRefractionLOD);
#endif
#else
float lodRefractionNormalized=saturate(refractionLOD/log2(vRefractionMicrosurfaceInfos.x));float lodRefractionNormalizedDoubled=lodRefractionNormalized*2.0;vec4 environmentRefractionMid=sampleRefraction(refractionSampler,refractionCoords);if (lodRefractionNormalizedDoubled<1.0){environmentRefraction=mix(
sampleRefraction(refractionSamplerHigh,refractionCoords),
environmentRefractionMid,
lodRefractionNormalizedDoubled
);} else {environmentRefraction=mix(
environmentRefractionMid,
sampleRefraction(refractionSamplerLow,refractionCoords),
lodRefractionNormalizedDoubled-1.0
);}
#endif
#ifdef SS_RGBDREFRACTION
environmentRefraction.rgb=fromRGBD(environmentRefraction);
#endif
#ifdef SS_GAMMAREFRACTION
environmentRefraction.rgb=toLinearSpace(environmentRefraction.rgb);
#endif
return environmentRefraction;}
#endif
#define pbr_inline
#define inline
subSurfaceOutParams subSurfaceBlock(
in vec3 vSubSurfaceIntensity
,in vec2 vThicknessParam
,in vec4 vTintColor
,in vec3 normalW
,in vec3 vSpecularEnvironmentReflectance
#ifdef SS_THICKNESSANDMASK_TEXTURE
,in vec4 thicknessMap
#endif
#ifdef SS_REFRACTIONINTENSITY_TEXTURE
,in vec4 refractionIntensityMap
#endif
#ifdef SS_TRANSLUCENCYINTENSITY_TEXTURE
,in vec4 translucencyIntensityMap
#endif
#ifdef REFLECTION
#ifdef SS_TRANSLUCENCY
,in mat4 reflectionMatrix
#ifdef USESPHERICALFROMREFLECTIONMAP
#if !defined(NORMAL) || !defined(USESPHERICALINVERTEX)
,in vec3 irradianceVector_
#endif
#if defined(REALTIME_FILTERING)
,in samplerCube reflectionSampler
,in vec2 vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,in sampler2D icdfSampler
#endif
#endif
#endif
#ifdef USEIRRADIANCEMAP
#ifdef REFLECTIONMAP_3D
,in samplerCube irradianceSampler
#else
,in sampler2D irradianceSampler
#endif
#endif
#endif
#endif
#if defined(SS_REFRACTION) || defined(SS_TRANSLUCENCY)
,in vec3 surfaceAlbedo
#endif
#ifdef SS_REFRACTION
,in vec3 vPositionW
,in vec3 viewDirectionW
,in mat4 view
,in vec4 vRefractionInfos
,in mat4 refractionMatrix
,in vec4 vRefractionMicrosurfaceInfos
,in vec4 vLightingIntensity
#ifdef SS_LINKREFRACTIONTOTRANSPARENCY
,in float alpha
#endif
#ifdef SS_LODINREFRACTIONALPHA
,in float NdotVUnclamped
#endif
#ifdef SS_LINEARSPECULARREFRACTION
,in float roughness
#endif
,in float alphaG
#ifdef SS_REFRACTIONMAP_3D
,in samplerCube refractionSampler
#ifndef LODBASEDMICROSFURACE
,in samplerCube refractionSamplerLow
,in samplerCube refractionSamplerHigh
#endif
#else
,in refractionSampler2D refractionSampler
#ifndef LODBASEDMICROSFURACE
,in sampler2D refractionSamplerLow
,in sampler2D refractionSamplerHigh
#endif
#endif
#ifdef ANISOTROPIC
,in anisotropicOutParams anisotropicOut
#endif
#ifdef REALTIME_FILTERING
,in vec2 vRefractionFilteringInfo
#endif
#ifdef SS_USE_LOCAL_REFRACTIONMAP_CUBIC
,in vec3 refractionPosition
,in vec3 refractionSize
#endif
#ifdef SS_DISPERSION
,in float dispersion
#endif
#endif
#ifdef SS_TRANSLUCENCY
,in vec3 vDiffusionDistance
,in vec4 vTranslucencyColor
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE
,in vec4 translucencyColorMap
#endif
#endif
)
{subSurfaceOutParams outParams;outParams.specularEnvironmentReflectance=vSpecularEnvironmentReflectance;
#ifdef SS_REFRACTION
float refractionIntensity=vSubSurfaceIntensity.x;
#ifdef SS_LINKREFRACTIONTOTRANSPARENCY
refractionIntensity*=(1.0-alpha);outParams.alpha=1.0;
#endif
#endif
#ifdef SS_TRANSLUCENCY
float translucencyIntensity=vSubSurfaceIntensity.y;
#endif
#ifdef SS_THICKNESSANDMASK_TEXTURE
#ifdef SS_USE_GLTF_TEXTURES
float thickness=thicknessMap.g*vThicknessParam.y+vThicknessParam.x;
#else
float thickness=thicknessMap.r*vThicknessParam.y+vThicknessParam.x;
#endif
#if DEBUGMODE>0
outParams.thicknessMap=thicknessMap;
#endif
#if defined(SS_REFRACTION) && defined(SS_REFRACTION_USE_INTENSITY_FROM_THICKNESS)
#ifdef SS_USE_GLTF_TEXTURES
refractionIntensity*=thicknessMap.r;
#else
refractionIntensity*=thicknessMap.g;
#endif
#endif
#if defined(SS_TRANSLUCENCY) && defined(SS_TRANSLUCENCY_USE_INTENSITY_FROM_THICKNESS)
#ifdef SS_USE_GLTF_TEXTURES
translucencyIntensity*=thicknessMap.a;
#else
translucencyIntensity*=thicknessMap.b;
#endif
#endif
#else
float thickness=vThicknessParam.y;
#endif
#if defined(SS_REFRACTION) && defined(SS_REFRACTIONINTENSITY_TEXTURE)
#ifdef SS_USE_GLTF_TEXTURES
refractionIntensity*=refractionIntensityMap.r;
#else
refractionIntensity*=refractionIntensityMap.g;
#endif
#endif
#if defined(SS_TRANSLUCENCY) && defined(SS_TRANSLUCENCYINTENSITY_TEXTURE)
#ifdef SS_USE_GLTF_TEXTURES
translucencyIntensity*=translucencyIntensityMap.a;
#else
translucencyIntensity*=translucencyIntensityMap.b;
#endif
#endif
#ifdef SS_TRANSLUCENCY
thickness=maxEps(thickness);vec4 translucencyColor=vTranslucencyColor;
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE
translucencyColor*=translucencyColorMap;
#endif
vec3 transmittance=transmittanceBRDF_Burley(translucencyColor.rgb,vDiffusionDistance,thickness);transmittance*=translucencyIntensity;outParams.transmittance=transmittance;outParams.translucencyIntensity=translucencyIntensity;
#endif
#ifdef SS_REFRACTION
vec4 environmentRefraction=vec4(0.,0.,0.,0.);
#ifdef SS_HAS_THICKNESS
float ior=vRefractionInfos.y;
#else
float ior=vRefractionMicrosurfaceInfos.w;
#endif
#ifdef SS_LODINREFRACTIONALPHA
float refractionAlphaG=alphaG;refractionAlphaG=mix(alphaG,0.0,clamp(ior*3.0-2.0,0.0,1.0));float refractionLOD=getLodFromAlphaG(vRefractionMicrosurfaceInfos.x,refractionAlphaG,NdotVUnclamped);
#elif defined(SS_LINEARSPECULARREFRACTION)
float refractionRoughness=alphaG;refractionRoughness=mix(alphaG,0.0,clamp(ior*3.0-2.0,0.0,1.0));float refractionLOD=getLinearLodFromRoughness(vRefractionMicrosurfaceInfos.x,refractionRoughness);
#else
float refractionAlphaG=alphaG;refractionAlphaG=mix(alphaG,0.0,clamp(ior*3.0-2.0,0.0,1.0));float refractionLOD=getLodFromAlphaG(vRefractionMicrosurfaceInfos.x,refractionAlphaG);
#endif
float refraction_ior=vRefractionInfos.y;
#ifdef SS_DISPERSION
float realIOR=1.0/refraction_ior;float iorDispersionSpread=0.04*dispersion*(realIOR-1.0);vec3 iors=vec3(1.0/(realIOR-iorDispersionSpread),refraction_ior,1.0/(realIOR+iorDispersionSpread));for (int i=0; i<3; i++) {refraction_ior=iors[i];
#endif
vec4 envSample=sampleEnvironmentRefraction(refraction_ior,thickness,refractionLOD,normalW,vPositionW,viewDirectionW,view,vRefractionInfos,refractionMatrix,vRefractionMicrosurfaceInfos,alphaG
#ifdef SS_REFRACTIONMAP_3D
,refractionSampler
#ifndef LODBASEDMICROSFURACE
,refractionSamplerLow
,refractionSamplerHigh
#endif
#else
,refractionSampler
#ifndef LODBASEDMICROSFURACE
,refractionSamplerLow
,refractionSamplerHigh
#endif
#endif
#ifdef ANISOTROPIC
,anisotropicOut
#endif
#ifdef REALTIME_FILTERING
,vRefractionFilteringInfo
#endif
#ifdef SS_USE_LOCAL_REFRACTIONMAP_CUBIC
,refractionPosition
,refractionSize
#endif
);
#ifdef SS_DISPERSION
environmentRefraction[i]=envSample[i];}
#else
environmentRefraction=envSample;
#endif
environmentRefraction.rgb*=vRefractionInfos.x;
#endif
#ifdef SS_REFRACTION
vec3 refractionTransmittance=vec3(refractionIntensity);
#ifdef SS_THICKNESSANDMASK_TEXTURE
vec3 volumeAlbedo=computeColorAtDistanceInMedia(vTintColor.rgb,vTintColor.w);refractionTransmittance*=cocaLambert(volumeAlbedo,thickness);
#elif defined(SS_LINKREFRACTIONTOTRANSPARENCY)
float maxChannel=max(max(surfaceAlbedo.r,surfaceAlbedo.g),surfaceAlbedo.b);vec3 volumeAlbedo=saturate(maxChannel*surfaceAlbedo);environmentRefraction.rgb*=volumeAlbedo;
#else
vec3 volumeAlbedo=computeColorAtDistanceInMedia(vTintColor.rgb,vTintColor.w);refractionTransmittance*=cocaLambert(volumeAlbedo,vThicknessParam.y);
#endif
#ifdef SS_ALBEDOFORREFRACTIONTINT
environmentRefraction.rgb*=surfaceAlbedo.rgb;
#endif
outParams.surfaceAlbedo=surfaceAlbedo;outParams.refractionOpacity=1.-refractionIntensity;
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
outParams.surfaceAlbedo*=outParams.refractionOpacity;
#endif
#ifdef UNUSED_MULTIPLEBOUNCES
vec3 bounceSpecularEnvironmentReflectance=(2.0*vSpecularEnvironmentReflectance)/(1.0+vSpecularEnvironmentReflectance);outParams.specularEnvironmentReflectance=mix(bounceSpecularEnvironmentReflectance,vSpecularEnvironmentReflectance,refractionIntensity);
#endif
#if DEBUGMODE>0
outParams.refractionTransmittance=refractionTransmittance;
#endif
outParams.finalRefraction=environmentRefraction.rgb*refractionTransmittance*vLightingIntensity.z;outParams.finalRefraction*=vec3(1.0)-vSpecularEnvironmentReflectance;
#if DEBUGMODE>0
outParams.environmentRefraction=environmentRefraction;
#endif
#endif
#if defined(REFLECTION) && defined(SS_TRANSLUCENCY)
#if defined(NORMAL) && defined(USESPHERICALINVERTEX) || !defined(USESPHERICALFROMREFLECTIONMAP)
vec3 irradianceVector=vec3(reflectionMatrix*vec4(normalW,0)).xyz;
#ifdef REFLECTIONMAP_OPPOSITEZ
irradianceVector.z*=-1.0;
#endif
#ifdef INVERTCUBICMAP
irradianceVector.y*=-1.0;
#endif
#else
vec3 irradianceVector=irradianceVector_;
#endif
#if defined(USESPHERICALFROMREFLECTIONMAP)
#if defined(REALTIME_FILTERING)
vec3 refractionIrradiance=irradiance(reflectionSampler,-irradianceVector,vReflectionFilteringInfo,0.0,surfaceAlbedo,irradianceVector
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
);
#else
vec3 refractionIrradiance=computeEnvironmentIrradiance(-irradianceVector);
#endif
#elif defined(USEIRRADIANCEMAP)
#ifdef REFLECTIONMAP_3D
vec3 irradianceCoords=irradianceVector;
#else
vec2 irradianceCoords=irradianceVector.xy;
#ifdef REFLECTIONMAP_PROJECTION
irradianceCoords/=irradianceVector.z;
#endif
irradianceCoords.y=1.0-irradianceCoords.y;
#endif
vec4 refractionIrradiance=sampleReflection(irradianceSampler,-irradianceCoords);
#ifdef RGBDREFLECTION
refractionIrradiance.rgb=fromRGBD(refractionIrradiance);
#endif
#ifdef GAMMAREFLECTION
refractionIrradiance.rgb=toLinearSpace(refractionIrradiance.rgb);
#endif
#else
vec4 refractionIrradiance=vec4(0.);
#endif
refractionIrradiance.rgb*=transmittance;
#ifdef SS_ALBEDOFORTRANSLUCENCYTINT
refractionIrradiance.rgb*=surfaceAlbedo.rgb;
#endif
outParams.refractionIrradiance=refractionIrradiance.rgb;
#endif
return outParams;}
#endif
`;N.IncludesShadersStore[sr]||(N.IncludesShadersStore[sr]=vu);const rg={name:sr,shader:vu},nr="clusteredLightingFunctions",Ru=`struct ClusteredLight {vec4 vLightData;vec4 vLightDiffuse;vec4 vLightSpecular;vec4 vLightDirection;vec4 vLightFalloff;};
#define inline
ClusteredLight getClusteredLight(sampler2D lightDataTexture,int index) {return ClusteredLight(
texelFetch(lightDataTexture,ivec2(0,index),0),
texelFetch(lightDataTexture,ivec2(1,index),0),
texelFetch(lightDataTexture,ivec2(2,index),0),
texelFetch(lightDataTexture,ivec2(3,index),0),
texelFetch(lightDataTexture,ivec2(4,index),0)
);}
int getClusteredSliceIndex(vec2 sliceData,float viewDepth) {return int(log(viewDepth)*sliceData.x+sliceData.y);}
`;N.IncludesShadersStore[nr]||(N.IncludesShadersStore[nr]=Ru);const ag={name:nr,shader:Ru},rr="pbrBlockReflectance0",Cu=`float reflectanceF0=reflectivityOut.reflectanceF0;vec3 specularEnvironmentR0=reflectivityOut.colorReflectanceF0;vec3 specularEnvironmentR90=reflectivityOut.colorReflectanceF90;
#ifdef ALPHAFRESNEL
float reflectance90=fresnelGrazingReflectance(reflectanceF0);specularEnvironmentR90=specularEnvironmentR90*reflectance90;
#endif
`;N.IncludesShadersStore[rr]||(N.IncludesShadersStore[rr]=Cu);const og={name:rr,shader:Cu},ar="pbrClusteredLightingFunctions",xu=`#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
#include<clusteredLightingFunctions>
#define inline
lightingInfo computeClusteredLighting(
sampler2D lightDataTexture,
sampler2D tileMaskTexture,
vec4 lightData,
ivec2 sliceRange,
vec3 V,
vec3 N,
vec3 posW,
vec3 surfaceAlbedo,
reflectivityOutParams reflectivityOut
#ifdef IRIDESCENCE
,float iridescenceIntensity
#endif
#ifdef SS_TRANSLUCENCY
,subSurfaceOutParams subSurfaceOut
#endif
#ifdef SPECULARTERM
,float AARoughnessFactor
#endif
#ifdef ANISOTROPIC
,anisotropicOutParams anisotropicOut
#endif
#ifdef SHEEN
,sheenOutParams sheenOut
#endif
#ifdef CLEARCOAT
,clearcoatOutParams clearcoatOut
#endif
) {float NdotV=absEps(dot(N,V));
#include<pbrBlockReflectance0>
#ifdef CLEARCOAT
specularEnvironmentR0=clearcoatOut.specularEnvironmentR0;
#endif
lightingInfo result;ivec2 tilePosition=ivec2(gl_FragCoord.xy*lightData.xy);int maskHeight=int(lightData.z);tilePosition.y=min(tilePosition.y,maskHeight-1);ivec2 batchRange=sliceRange/CLUSTLIGHT_BATCH;int batchOffset=batchRange.x*CLUSTLIGHT_BATCH;tilePosition.y+=maskHeight*batchRange.x;for (int i=batchRange.x; i<=batchRange.y; i+=1) {uint mask=uint(texelFetch(tileMaskTexture,tilePosition,0).r);tilePosition.y+=maskHeight;int maskOffset=max(sliceRange.x-batchOffset,0);int maskWidth=min(sliceRange.y-batchOffset+1,CLUSTLIGHT_BATCH);mask=extractBits(mask,maskOffset,maskWidth);while (mask != 0u) {uint bit=mask & -mask;mask ^= bit;int position=onlyBitPosition(bit);ClusteredLight light=getClusteredLight(lightDataTexture,batchOffset+maskOffset+position);preLightingInfo preInfo=computePointAndSpotPreLightingInfo(light.vLightData,V,N,posW);preInfo.NdotV=NdotV;preInfo.attenuation=computeDistanceLightFalloff(preInfo.lightOffset,preInfo.lightDistanceSquared,light.vLightFalloff.x,light.vLightFalloff.y);if (light.vLightDirection.w>=0.0) {preInfo.attenuation*=computeDirectionalLightFalloff(light.vLightDirection.xyz,preInfo.L,light.vLightDirection.w,light.vLightData.w,light.vLightFalloff.z,light.vLightFalloff.w);}
preInfo.roughness=adjustRoughnessFromLightProperties(reflectivityOut.roughness,light.vLightSpecular.a,preInfo.lightDistance);preInfo.diffuseRoughness=reflectivityOut.diffuseRoughness;preInfo.surfaceAlbedo=surfaceAlbedo;
#ifdef IRIDESCENCE
preInfo.iridescenceIntensity=iridescenceIntensity;
#endif
lightingInfo info;
#ifdef SS_TRANSLUCENCY
#ifdef SS_TRANSLUCENCY_LEGACY
info.diffuse=computeDiffuseTransmittedLighting(preInfo,light.vLightDiffuse.rgb,subSurfaceOut.transmittance);info.diffuseTransmission=vec3(0);
#else
info.diffuse=computeDiffuseLighting(preInfo,light.vLightDiffuse.rgb)*(1.0-subSurfaceOut.translucencyIntensity);info.diffuseTransmission=computeDiffuseTransmittedLighting(preInfo,light.vLightDiffuse.rgb,subSurfaceOut.transmittance);
#endif
#else
info.diffuse=computeDiffuseLighting(preInfo,light.vLightDiffuse.rgb);
#endif
#ifdef SPECULARTERM
#if CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR
vec3 metalFresnel=reflectivityOut.specularWeight*getF82Specular(preInfo.VdotH,specularEnvironmentR0,reflectivityOut.colorReflectanceF90,reflectivityOut.roughness);vec3 dielectricFresnel=fresnelSchlickGGX(preInfo.VdotH,reflectivityOut.dielectricColorF0,reflectivityOut.colorReflectanceF90);vec3 coloredFresnel=mix(dielectricFresnel,metalFresnel,reflectivityOut.metallic);
#else
vec3 coloredFresnel=fresnelSchlickGGX(preInfo.VdotH,specularEnvironmentR0,reflectivityOut.colorReflectanceF90);
#endif
#ifndef LEGACY_SPECULAR_ENERGY_CONSERVATION
float NdotH=dot(N,preInfo.H);vec3 fresnel=fresnelSchlickGGX(NdotH,vec3(reflectanceF0),specularEnvironmentR90);info.diffuse*=(vec3(1.0)-fresnel);
#endif
#ifdef ANISOTROPIC
info.specular=computeAnisotropicSpecularLighting(preInfo,V,N,anisotropicOut.anisotropicTangent,anisotropicOut.anisotropicBitangent,anisotropicOut.anisotropy,specularEnvironmentR0,specularEnvironmentR90,AARoughnessFactor,light.vLightDiffuse.rgb);
#else
info.specular=computeSpecularLighting(preInfo,N,specularEnvironmentR0,coloredFresnel,AARoughnessFactor,light.vLightDiffuse.rgb);
#endif
#endif
#ifdef SHEEN
#ifdef SHEEN_LINKWITHALBEDO
preInfo.roughness=sheenOut.sheenIntensity;
#else
preInfo.roughness=adjustRoughnessFromLightProperties(sheenOut.sheenRoughness,light.vLightSpecular.a,preInfo.lightDistance);
#endif
info.sheen=computeSheenLighting(preInfo,N,sheenOut.sheenColor,specularEnvironmentR90,AARoughnessFactor,light.vLightDiffuse.rgb);
#endif
#ifdef CLEARCOAT
preInfo.roughness=adjustRoughnessFromLightProperties(clearcoatOut.clearCoatRoughness,light.vLightSpecular.a,preInfo.lightDistance);info.clearCoat=computeClearCoatLighting(preInfo,clearcoatOut.clearCoatNormalW,clearcoatOut.clearCoatAARoughnessFactors.x,clearcoatOut.clearCoatIntensity,light.vLightDiffuse.rgb);
#ifdef CLEARCOAT_TINT
float absorption=computeClearCoatLightingAbsorption(clearcoatOut.clearCoatNdotVRefract,preInfo.L,clearcoatOut.clearCoatNormalW,clearcoatOut.clearCoatColor,clearcoatOut.clearCoatThickness,clearcoatOut.clearCoatIntensity);info.diffuse*=absorption;
#ifdef SS_TRANSLUCENCY
info.diffuseTransmission*=absorption;
#endif
#ifdef SPECULARTERM
info.specular*=absorption;
#endif
#endif
info.diffuse*=info.clearCoat.w;
#ifdef SS_TRANSLUCENCY
info.diffuseTransmission*=info.clearCoat.w;
#endif
#ifdef SPECULARTERM
info.specular*=info.clearCoat.w;
#endif
#ifdef SHEEN
info.sheen*=info.clearCoat.w;
#endif
#endif
result.diffuse+=info.diffuse;
#ifdef SS_TRANSLUCENCY
result.diffuseTransmission+=info.diffuseTransmission;
#endif
#ifdef SPECULARTERM
result.specular+=info.specular;
#endif
#ifdef CLEARCOAT
result.clearCoat+=info.clearCoat;
#endif
#ifdef SHEEN
result.sheen+=info.sheen;
#endif
}
batchOffset+=CLUSTLIGHT_BATCH;}
return result;}
#endif
`;N.IncludesShadersStore[ar]||(N.IncludesShadersStore[ar]=xu);const lg={name:ar,shader:xu},or="pbrBlockNormalFinal",Mu=`#if defined(FORCENORMALFORWARD) && defined(NORMAL)
vec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;
#if defined(TWOSIDEDLIGHTING)
faceNormal=gl_FrontFacing ? faceNormal : -faceNormal;
#endif
#ifdef BENTNORMAL
bentNormalW*=sign(dot(normalW,faceNormal));
#endif
normalW*=sign(dot(normalW,faceNormal));
#endif
#if defined(TWOSIDEDLIGHTING) && defined(NORMAL)
#if defined(MIRRORED)
normalW=gl_FrontFacing ? -normalW : normalW;
#ifdef BENTNORMAL
bentNormalW=gl_FrontFacing ? -bentNormalW : bentNormalW;
#endif
#else
normalW=gl_FrontFacing ? normalW : -normalW;
#ifdef BENTNORMAL
bentNormalW=gl_FrontFacing ? bentNormalW : -bentNormalW;
#endif
#endif
#endif
`;N.IncludesShadersStore[or]||(N.IncludesShadersStore[or]=Mu);const cg={name:or,shader:Mu},lr="pbrBlockLightmapInit",bu=`#ifdef LIGHTMAP
vec4 lightmapColor=TEXRD(lightmapSampler,vLightmapUV+uvOffset);
#ifdef RGBDLIGHTMAP
lightmapColor.rgb=fromRGBD(lightmapColor);
#endif
#ifdef GAMMALIGHTMAP
lightmapColor.rgb=toLinearSpace(lightmapColor.rgb);
#endif
lightmapColor.rgb*=vLightmapInfos.y;
#endif
`;N.IncludesShadersStore[lr]||(N.IncludesShadersStore[lr]=bu);const fg={name:lr,shader:bu},cr="pbrBlockGeometryInfo",Du=`float NdotVUnclamped=dot(normalW,viewDirectionW);float NdotV=absEps(NdotVUnclamped);float alphaG=convertRoughnessToAverageSlope(roughness);vec2 AARoughnessFactors=getAARoughnessFactors(normalW.xyz);
#ifdef SPECULARAA
alphaG+=AARoughnessFactors.y;
#endif
#if defined(ENVIRONMENTBRDF)
vec3 environmentBrdf=getBRDFLookup(NdotV,roughness);
#endif
#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)
#ifdef RADIANCEOCCLUSION
#ifdef AMBIENTINGRAYSCALE
float ambientMonochrome=aoOut.ambientOcclusionColor.r;
#else
float ambientMonochrome=getLuminance(aoOut.ambientOcclusionColor);
#endif
float seo=environmentRadianceOcclusion(ambientMonochrome,NdotVUnclamped);
#endif
#ifdef HORIZONOCCLUSION
#ifdef BUMP
#ifdef REFLECTIONMAP_3D
float eho=environmentHorizonOcclusion(-viewDirectionW,normalW,geometricNormalW);
#endif
#endif
#endif
#endif
`;N.IncludesShadersStore[cr]||(N.IncludesShadersStore[cr]=Du);const ug={name:cr,shader:Du},fr="pbrBlockReflectance",Nu=`#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)
vec3 baseSpecularEnvironmentReflectance=getReflectanceFromBRDFLookup(vec3(reflectanceF0),reflectivityOut.reflectanceF90,environmentBrdf);
#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)
vec3 metalEnvironmentReflectance=reflectivityOut.specularWeight*getF82Specular(NdotV,clearcoatOut.specularEnvironmentR0,reflectivityOut.colorReflectanceF90,reflectivityOut.roughness);vec3 dielectricEnvironmentReflectance=getReflectanceFromBRDFLookup(reflectivityOut.dielectricColorF0,reflectivityOut.colorReflectanceF90,environmentBrdf);vec3 colorSpecularEnvironmentReflectance=mix(dielectricEnvironmentReflectance,metalEnvironmentReflectance,reflectivityOut.metallic);
#else
vec3 colorSpecularEnvironmentReflectance=getReflectanceFromBRDFLookup(clearcoatOut.specularEnvironmentR0,reflectivityOut.colorReflectanceF90,environmentBrdf);
#endif
#if defined(RADIANCEOCCLUSION) && !defined(BENTNORMAL)
colorSpecularEnvironmentReflectance*=seo;
#endif
#ifdef HORIZONOCCLUSION
#ifdef BUMP
#ifdef REFLECTIONMAP_3D
colorSpecularEnvironmentReflectance*=eho;
#endif
#endif
#endif
#else
vec3 colorSpecularEnvironmentReflectance=getReflectanceFromAnalyticalBRDFLookup_Jones(NdotV,clearcoatOut.specularEnvironmentR0,specularEnvironmentR90,sqrt(microSurface));vec3 baseSpecularEnvironmentReflectance=getReflectanceFromAnalyticalBRDFLookup_Jones(NdotV,vec3(reflectanceF0),reflectivityOut.reflectanceF90,sqrt(microSurface));
#endif
#ifdef CLEARCOAT
colorSpecularEnvironmentReflectance*=clearcoatOut.conservationFactor;
#if defined(CLEARCOAT_TINT)
colorSpecularEnvironmentReflectance*=clearcoatOut.absorption;
#endif
#endif
`;N.IncludesShadersStore[fr]||(N.IncludesShadersStore[fr]=Nu);const hg={name:fr,shader:Nu},ur="pbrBlockDirectLighting",yu=`vec3 diffuseBase=vec3(0.,0.,0.);
#ifdef SS_TRANSLUCENCY
vec3 diffuseTransmissionBase=vec3(0.,0.,0.);
#endif
#ifdef SPECULARTERM
vec3 specularBase=vec3(0.,0.,0.);
#endif
#ifdef CLEARCOAT
vec3 clearCoatBase=vec3(0.,0.,0.);
#endif
#ifdef SHEEN
vec3 sheenBase=vec3(0.,0.,0.);
#endif
#if defined(SPECULARTERM) && defined(LIGHT0)
vec3 coloredFresnel;
#endif
preLightingInfo preInfo;lightingInfo info;float shadow=1.; 
float aggShadow=0.;float numLights=0.;
#if defined(CLEARCOAT) && defined(CLEARCOAT_TINT)
vec3 absorption=vec3(0.);
#endif
`;N.IncludesShadersStore[ur]||(N.IncludesShadersStore[ur]=yu);const dg={name:ur,shader:yu},hr="lightFragment",Ou=`#ifdef LIGHT{X}
#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})
#else
vec4 diffuse{X}=light{X}.vLightDiffuse;
#define CUSTOM_LIGHT{X}_COLOR 
#if defined(PBR) && defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0
{int sliceIndex=min(getClusteredSliceIndex(light{X}.vSliceData,vViewDepth),CLUSTLIGHT_SLICES-1);info=computeClusteredLighting(
lightDataTexture{X},
tileMaskTexture{X},
light{X}.vLightData,
ivec2(light{X}.vSliceRanges[sliceIndex]),
viewDirectionW,
normalW,
vPositionW,
surfaceAlbedo,
reflectivityOut
#ifdef IRIDESCENCE
,iridescenceIntensity
#endif
#ifdef SS_TRANSLUCENCY
,subSurfaceOut
#endif
#ifdef SPECULARTERM
,AARoughnessFactors.x
#endif
#ifdef ANISOTROPIC
,anisotropicOut
#endif
#ifdef SHEEN
,sheenOut
#endif
#ifdef CLEARCOAT
,clearcoatOut
#endif
);}
#elif defined(PBR)
#ifdef SPOTLIGHT{X}
preInfo=computePointAndSpotPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW,vPositionW);
#elif defined(POINTLIGHT{X})
preInfo=computePointAndSpotPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW,vPositionW);
#elif defined(HEMILIGHT{X})
preInfo=computeHemisphericPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW);
#elif defined(DIRLIGHT{X})
preInfo=computeDirectionalPreLightingInfo(light{X}.vLightData,viewDirectionW,normalW);
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
#if defined(RECTAREALIGHTEMISSIONTEXTURE{X})
preInfo=computeAreaPreLightingInfoWithTexture(areaLightsLTC1Sampler,areaLightsLTC2Sampler,rectAreaLightEmissionTexture{X},viewDirectionW,normalW,vPositionW,light{X}.vLightData,light{X}.vLightWidth.xyz,light{X}.vLightHeight.xyz,roughness);
#else
preInfo=computeAreaPreLightingInfo(areaLightsLTC1Sampler,areaLightsLTC2Sampler,viewDirectionW,normalW,vPositionW,light{X}.vLightData,light{X}.vLightWidth.xyz,light{X}.vLightHeight.xyz,roughness);
#endif
#endif
preInfo.NdotV=NdotV;
#ifdef SPOTLIGHT{X}
#ifdef LIGHT_FALLOFF_GLTF{X}
preInfo.attenuation=computeDistanceLightFalloff_GLTF(preInfo.lightDistanceSquared,light{X}.vLightFalloff.y);
#ifdef IESLIGHTTEXTURE{X}
preInfo.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo.L,iesLightTexture{X});
#else
preInfo.attenuation*=computeDirectionalLightFalloff_GLTF(light{X}.vLightDirection.xyz,preInfo.L,light{X}.vLightFalloff.z,light{X}.vLightFalloff.w);
#endif
#elif defined(LIGHT_FALLOFF_PHYSICAL{X})
preInfo.attenuation=computeDistanceLightFalloff_Physical(preInfo.lightDistanceSquared);
#ifdef IESLIGHTTEXTURE{X}
preInfo.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo.L,iesLightTexture{X});
#else
preInfo.attenuation*=computeDirectionalLightFalloff_Physical(light{X}.vLightDirection.xyz,preInfo.L,light{X}.vLightDirection.w);
#endif
#elif defined(LIGHT_FALLOFF_STANDARD{X})
preInfo.attenuation=computeDistanceLightFalloff_Standard(preInfo.lightOffset,light{X}.vLightFalloff.x);
#ifdef IESLIGHTTEXTURE{X}
preInfo.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo.L,iesLightTexture{X});
#else
preInfo.attenuation*=computeDirectionalLightFalloff_Standard(light{X}.vLightDirection.xyz,preInfo.L,light{X}.vLightDirection.w,light{X}.vLightData.w);
#endif
#else
preInfo.attenuation=computeDistanceLightFalloff(preInfo.lightOffset,preInfo.lightDistanceSquared,light{X}.vLightFalloff.x,light{X}.vLightFalloff.y);
#ifdef IESLIGHTTEXTURE{X}
preInfo.attenuation*=computeDirectionalLightFalloff_IES(light{X}.vLightDirection.xyz,preInfo.L,iesLightTexture{X});
#else
preInfo.attenuation*=computeDirectionalLightFalloff(light{X}.vLightDirection.xyz,preInfo.L,light{X}.vLightDirection.w,light{X}.vLightData.w,light{X}.vLightFalloff.z,light{X}.vLightFalloff.w);
#endif
#endif
#elif defined(POINTLIGHT{X})
#ifdef LIGHT_FALLOFF_GLTF{X}
preInfo.attenuation=computeDistanceLightFalloff_GLTF(preInfo.lightDistanceSquared,light{X}.vLightFalloff.y);
#elif defined(LIGHT_FALLOFF_PHYSICAL{X})
preInfo.attenuation=computeDistanceLightFalloff_Physical(preInfo.lightDistanceSquared);
#elif defined(LIGHT_FALLOFF_STANDARD{X})
preInfo.attenuation=computeDistanceLightFalloff_Standard(preInfo.lightOffset,light{X}.vLightFalloff.x);
#else
preInfo.attenuation=computeDistanceLightFalloff(preInfo.lightOffset,preInfo.lightDistanceSquared,light{X}.vLightFalloff.x,light{X}.vLightFalloff.y);
#endif
#else
preInfo.attenuation=1.0;
#endif
#if defined(HEMILIGHT{X})
preInfo.roughness=roughness;
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
preInfo.roughness=roughness;
#else
preInfo.roughness=adjustRoughnessFromLightProperties(roughness,light{X}.vLightSpecular.a,preInfo.lightDistance);
#endif
preInfo.diffuseRoughness=diffuseRoughness;preInfo.surfaceAlbedo=surfaceAlbedo;
#ifdef IRIDESCENCE
preInfo.iridescenceIntensity=iridescenceIntensity;
#endif
#ifdef SS_TRANSLUCENCY
info.diffuseTransmission=vec3(0.0);
#endif
#ifdef HEMILIGHT{X}
info.diffuse=computeHemisphericDiffuseLighting(preInfo,diffuse{X}.rgb,light{X}.vLightGround);
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
info.diffuse=computeAreaDiffuseLighting(preInfo,diffuse{X}.rgb);
#elif defined(SS_TRANSLUCENCY)
#ifndef SS_TRANSLUCENCY_LEGACY
info.diffuse=computeDiffuseLighting(preInfo,diffuse{X}.rgb)*(1.0-subSurfaceOut.translucencyIntensity);info.diffuseTransmission=computeDiffuseTransmittedLighting(preInfo,diffuse{X}.rgb,subSurfaceOut.transmittance); 
#else
info.diffuse=computeDiffuseTransmittedLighting(preInfo,diffuse{X}.rgb,subSurfaceOut.transmittance);
#endif
#else
info.diffuse=computeDiffuseLighting(preInfo,diffuse{X}.rgb);
#endif
#ifdef SPECULARTERM
#if defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
info.specular=computeAreaSpecularLighting(preInfo,light{X}.vLightSpecular.rgb,clearcoatOut.specularEnvironmentR0,reflectivityOut.colorReflectanceF90);
#else
#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)
{vec3 metalFresnel=reflectivityOut.specularWeight*getF82Specular(preInfo.VdotH,clearcoatOut.specularEnvironmentR0,reflectivityOut.colorReflectanceF90,reflectivityOut.roughness);vec3 dielectricFresnel=fresnelSchlickGGX(preInfo.VdotH,reflectivityOut.dielectricColorF0,reflectivityOut.colorReflectanceF90);coloredFresnel=mix(dielectricFresnel,metalFresnel,reflectivityOut.metallic);}
#else
coloredFresnel=fresnelSchlickGGX(preInfo.VdotH,clearcoatOut.specularEnvironmentR0,reflectivityOut.colorReflectanceF90);
#endif
#ifndef LEGACY_SPECULAR_ENERGY_CONSERVATION
{float NdotH=dot(normalW,preInfo.H);vec3 fresnel=fresnelSchlickGGX(NdotH,vec3(reflectanceF0),specularEnvironmentR90);info.diffuse*=(vec3(1.0)-fresnel);}
#endif
#ifdef ANISOTROPIC
info.specular=computeAnisotropicSpecularLighting(preInfo,viewDirectionW,normalW,anisotropicOut.anisotropicTangent,anisotropicOut.anisotropicBitangent,anisotropicOut.anisotropy,clearcoatOut.specularEnvironmentR0,specularEnvironmentR90,AARoughnessFactors.x,diffuse{X}.rgb);
#else
info.specular=computeSpecularLighting(preInfo,normalW,clearcoatOut.specularEnvironmentR0,coloredFresnel,AARoughnessFactors.x,diffuse{X}.rgb);
#endif
#endif
#endif
#ifndef AREALIGHT{X}
#ifdef SHEEN
#ifdef SHEEN_LINKWITHALBEDO
preInfo.roughness=sheenOut.sheenIntensity;
#else
#ifdef HEMILIGHT{X}
preInfo.roughness=sheenOut.sheenRoughness;
#else
preInfo.roughness=adjustRoughnessFromLightProperties(sheenOut.sheenRoughness,light{X}.vLightSpecular.a,preInfo.lightDistance);
#endif
#endif
info.sheen=computeSheenLighting(preInfo,normalW,sheenOut.sheenColor,specularEnvironmentR90,AARoughnessFactors.x,diffuse{X}.rgb);
#endif
#ifdef CLEARCOAT
#ifdef HEMILIGHT{X}
preInfo.roughness=clearcoatOut.clearCoatRoughness;
#else
preInfo.roughness=adjustRoughnessFromLightProperties(clearcoatOut.clearCoatRoughness,light{X}.vLightSpecular.a,preInfo.lightDistance);
#endif
info.clearCoat=computeClearCoatLighting(preInfo,clearcoatOut.clearCoatNormalW,clearcoatOut.clearCoatAARoughnessFactors.x,clearcoatOut.clearCoatIntensity,diffuse{X}.rgb);
#ifdef CLEARCOAT_TINT
absorption=computeClearCoatLightingAbsorption(clearcoatOut.clearCoatNdotVRefract,preInfo.L,clearcoatOut.clearCoatNormalW,clearcoatOut.clearCoatColor,clearcoatOut.clearCoatThickness,clearcoatOut.clearCoatIntensity);info.diffuse*=absorption;
#ifdef SS_TRANSLUCENCY
info.diffuseTransmission*=absorption;
#endif
#ifdef SPECULARTERM
info.specular*=absorption;
#endif
#endif
info.diffuse*=info.clearCoat.w;
#ifdef SS_TRANSLUCENCY
info.diffuseTransmission*=info.clearCoat.w;
#endif
#ifdef SPECULARTERM
info.specular*=info.clearCoat.w;
#endif
#ifdef SHEEN
info.sheen*=info.clearCoat.w;
#endif
#endif
#endif
#else
#ifdef SPOTLIGHT{X}
#ifdef IESLIGHTTEXTURE{X}
info=computeIESSpotLighting(viewDirectionW,normalW,light{X}.vLightData,light{X}.vLightDirection,diffuse{X}.rgb,light{X}.vLightSpecular.rgb,diffuse{X}.a,glossiness,iesLightTexture{X});
#else
info=computeSpotLighting(viewDirectionW,normalW,light{X}.vLightData,light{X}.vLightDirection,diffuse{X}.rgb,light{X}.vLightSpecular.rgb,diffuse{X}.a,glossiness);
#endif
#elif defined(HEMILIGHT{X})
info=computeHemisphericLighting(viewDirectionW,normalW,light{X}.vLightData,diffuse{X}.rgb,light{X}.vLightSpecular.rgb,light{X}.vLightGround,glossiness);
#elif defined(POINTLIGHT{X}) || defined(DIRLIGHT{X})
info=computeLighting(viewDirectionW,normalW,light{X}.vLightData,diffuse{X}.rgb,light{X}.vLightSpecular.rgb,diffuse{X}.a,glossiness);
#elif defined(AREALIGHT{X}) && defined(AREALIGHTUSED) && defined(AREALIGHTSUPPORTED)
#if defined(RECTAREALIGHTEMISSIONTEXTURE{X})
info=computeAreaLightingWithTexture(areaLightsLTC1Sampler,areaLightsLTC2Sampler,rectAreaLightEmissionTexture{X},viewDirectionW,normalW,vPositionW,light{X}.vLightData.xyz,light{X}.vLightWidth.rgb,light{X}.vLightHeight.rgb,diffuse{X}.rgb,light{X}.vLightSpecular.rgb,
#ifdef AREALIGHTNOROUGHTNESS
0.5
#else
vReflectionInfos.y
#endif
#else
info=computeAreaLighting(areaLightsLTC1Sampler,areaLightsLTC2Sampler,viewDirectionW,normalW,vPositionW,light{X}.vLightData.xyz,light{X}.vLightWidth.rgb,light{X}.vLightHeight.rgb,diffuse{X}.rgb,light{X}.vLightSpecular.rgb,
#ifdef AREALIGHTNOROUGHTNESS
0.5
#else
vReflectionInfos.y
#endif
#endif
);
#elif defined(CLUSTLIGHT{X}) && CLUSTLIGHT_BATCH>0
{int sliceIndex=min(getClusteredSliceIndex(light{X}.vSliceData,vViewDepth),CLUSTLIGHT_SLICES-1);info=computeClusteredLighting(lightDataTexture{X},tileMaskTexture{X},viewDirectionW,normalW,light{X}.vLightData,ivec2(light{X}.vSliceRanges[sliceIndex]),glossiness);}
#endif
#endif
#ifdef PROJECTEDLIGHTTEXTURE{X}
info.diffuse*=computeProjectionTextureDiffuseLighting(projectionLightTexture{X},textureProjectionMatrix{X},vPositionW);
#endif
#endif
#ifdef SHADOW{X}
#ifdef SHADOWCSM{X}
for (int i=0; i<SHADOWCSMNUM_CASCADES{X}; i++)
{
#ifdef SHADOWCSM_RIGHTHANDED{X}
diff{X}=viewFrustumZ{X}[i]+vPositionFromCamera{X}.z;
#else
diff{X}=viewFrustumZ{X}[i]-vPositionFromCamera{X}.z;
#endif
if (diff{X}>=0.) {index{X}=i;break;}}
#ifdef SHADOWCSMUSESHADOWMAXZ{X}
if (index{X}>=0)
#endif
{
#if defined(SHADOWPCF{X})
#if defined(SHADOWLOWQUALITY{X})
shadow=computeShadowWithCSMPCF1(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow=computeShadowWithCSMPCF3(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
shadow=computeShadowWithCSMPCF5(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCSS{X})
#if defined(SHADOWLOWQUALITY{X})
shadow=computeShadowWithCSMPCSS16(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow=computeShadowWithCSMPCSS32(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#else
shadow=computeShadowWithCSMPCSS64(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#endif
#else
shadow=computeShadowCSM(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#ifdef SHADOWCSMDEBUG{X}
shadowDebug{X}=vec3(shadow)*vCascadeColorsMultiplier{X}[index{X}];
#endif
#ifndef SHADOWCSMNOBLEND{X}
float frustumLength=frustumLengths{X}[index{X}];float diffRatio=clamp(diff{X}/frustumLength,0.,1.)*cascadeBlendFactor{X};if (index{X}<(SHADOWCSMNUM_CASCADES{X}-1) && diffRatio<1.)
{index{X}+=1;float nextShadow=0.;
#if defined(SHADOWPCF{X})
#if defined(SHADOWLOWQUALITY{X})
nextShadow=computeShadowWithCSMPCF1(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
nextShadow=computeShadowWithCSMPCF3(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
nextShadow=computeShadowWithCSMPCF5(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCSS{X})
#if defined(SHADOWLOWQUALITY{X})
nextShadow=computeShadowWithCSMPCSS16(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#elif defined(SHADOWMEDIUMQUALITY{X})
nextShadow=computeShadowWithCSMPCSS32(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#else
nextShadow=computeShadowWithCSMPCSS64(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w,lightSizeUVCorrection{X}[index{X}],depthCorrection{X}[index{X}],penumbraDarkness{X});
#endif
#else
nextShadow=computeShadowCSM(float(index{X}),vPositionFromLight{X}[index{X}],vDepthMetric{X}[index{X}],shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
shadow=mix(nextShadow,shadow,diffRatio);
#ifdef SHADOWCSMDEBUG{X}
shadowDebug{X}=mix(vec3(nextShadow)*vCascadeColorsMultiplier{X}[index{X}],shadowDebug{X},diffRatio);
#endif
}
#endif
}
#elif defined(SHADOWCLOSEESM{X})
#if defined(SHADOWCUBE{X})
shadow=computeShadowWithCloseESMCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.depthValues);
#else
shadow=computeShadowWithCloseESM(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWESM{X})
#if defined(SHADOWCUBE{X})
shadow=computeShadowWithESMCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.depthValues);
#else
shadow=computeShadowWithESM(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.z,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPOISSON{X})
#if defined(SHADOWCUBE{X})
shadow=computeShadowWithPoissonSamplingCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.x,light{X}.depthValues);
#else
shadow=computeShadowWithPoissonSampling(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCF{X})
#if defined(SHADOWLOWQUALITY{X})
shadow=computeShadowWithPCF1(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow=computeShadowWithPCF3(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
shadow=computeShadowWithPCF5(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.yz,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#elif defined(SHADOWPCSS{X})
#if defined(SHADOWLOWQUALITY{X})
shadow=computeShadowWithPCSS16(vPositionFromLight{X},vDepthMetric{X},depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#elif defined(SHADOWMEDIUMQUALITY{X})
shadow=computeShadowWithPCSS32(vPositionFromLight{X},vDepthMetric{X},depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#else
shadow=computeShadowWithPCSS64(vPositionFromLight{X},vDepthMetric{X},depthTexture{X},shadowTexture{X},light{X}.shadowsInfo.y,light{X}.shadowsInfo.z,light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#else
#if defined(SHADOWCUBE{X})
shadow=computeShadowCube(vPositionW,light{X}.vLightData.xyz,shadowTexture{X},light{X}.shadowsInfo.x,light{X}.depthValues);
#else
shadow=computeShadow(vPositionFromLight{X},vDepthMetric{X},shadowTexture{X},light{X}.shadowsInfo.x,light{X}.shadowsInfo.w);
#endif
#endif
#ifdef SHADOWONLY
#ifndef SHADOWINUSE
#define SHADOWINUSE
#endif
globalShadow+=shadow;shadowLightCount+=1.0;
#endif
#else
shadow=1.;
#endif
aggShadow+=shadow;numLights+=1.0;
#ifndef SHADOWONLY
#ifdef CUSTOMUSERLIGHTING
diffuseBase+=computeCustomDiffuseLighting(info,diffuseBase,shadow);
#ifdef SPECULARTERM
specularBase+=computeCustomSpecularLighting(info,specularBase,shadow);
#endif
#elif defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X})
diffuseBase+=lightmapColor.rgb*shadow;
#ifdef SPECULARTERM
#ifndef LIGHTMAPNOSPECULAR{X}
specularBase+=info.specular*shadow*lightmapColor.rgb;
#endif
#endif
#ifdef CLEARCOAT
#ifndef LIGHTMAPNOSPECULAR{X}
clearCoatBase+=info.clearCoat.rgb*shadow*lightmapColor.rgb;
#endif
#endif
#ifdef SHEEN
#ifndef LIGHTMAPNOSPECULAR{X}
sheenBase+=info.sheen.rgb*shadow;
#endif
#endif
#else
#ifdef SHADOWCSMDEBUG{X}
diffuseBase+=info.diffuse*shadowDebug{X};
#else
diffuseBase+=info.diffuse*shadow;
#endif
#ifdef SS_TRANSLUCENCY
diffuseTransmissionBase+=info.diffuseTransmission*shadow;
#endif
#ifdef SPECULARTERM
specularBase+=info.specular*shadow;
#endif
#ifdef CLEARCOAT
clearCoatBase+=info.clearCoat.rgb*shadow;
#endif
#ifdef SHEEN
sheenBase+=info.sheen.rgb*shadow;
#endif
#endif
#endif
#endif
`;N.IncludesShadersStore[hr]||(N.IncludesShadersStore[hr]=Ou);const _g={name:hr,shader:Ou},dr="pbrBlockFinalLitComponents",Lu=`aggShadow=aggShadow/numLights;
#if defined(ENVIRONMENTBRDF)
#ifdef MS_BRDF_ENERGY_CONSERVATION
vec3 baseSpecularEnergyConservationFactor=getEnergyConservationFactor(vec3(reflectanceF0),environmentBrdf);vec3 coloredEnergyConservationFactor=getEnergyConservationFactor(clearcoatOut.specularEnvironmentR0,environmentBrdf);
#endif
#endif
#if defined(SHEEN) && defined(SHEEN_ALBEDOSCALING) && defined(ENVIRONMENTBRDF)
surfaceAlbedo.rgb=sheenOut.sheenAlbedoScaling*surfaceAlbedo.rgb;
#endif
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
#ifndef METALLICWORKFLOW
#ifdef SPECULAR_GLOSSINESS_ENERGY_CONSERVATION
surfaceAlbedo.rgb=(1.-reflectanceF0)*surfaceAlbedo.rgb;
#endif
#endif
#endif
#ifdef REFLECTION
vec3 finalIrradiance=reflectionOut.environmentIrradiance;
#ifndef LEGACY_SPECULAR_ENERGY_CONSERVATION
#if defined(METALLICWORKFLOW) || defined(SPECULAR_GLOSSINESS_ENERGY_CONSERVATION)
vec3 baseSpecularEnergy=vec3(baseSpecularEnvironmentReflectance);
#if defined(ENVIRONMENTBRDF)
#ifdef MS_BRDF_ENERGY_CONSERVATION
baseSpecularEnergy*=baseSpecularEnergyConservationFactor;
#endif
#endif
finalIrradiance*=clamp(vec3(1.0)-baseSpecularEnergy,0.0,1.0);
#endif
#endif
#if defined(CLEARCOAT)
finalIrradiance*=clearcoatOut.conservationFactor;
#if defined(CLEARCOAT_TINT)
finalIrradiance*=clearcoatOut.absorption;
#endif
#endif
#ifndef SS_APPLY_ALBEDO_AFTER_SUBSURFACE
finalIrradiance*=surfaceAlbedo.rgb;
#endif
#if defined(SS_REFRACTION) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION) 
finalIrradiance*=subSurfaceOut.refractionOpacity;
#endif
#if defined(SS_TRANSLUCENCY)
finalIrradiance*=(1.0-subSurfaceOut.translucencyIntensity);finalIrradiance+=subSurfaceOut.refractionIrradiance;
#endif
#ifdef SS_APPLY_ALBEDO_AFTER_SUBSURFACE
finalIrradiance*=surfaceAlbedo.rgb;
#endif
finalIrradiance*=vLightingIntensity.z;finalIrradiance*=aoOut.ambientOcclusionColor;
#endif
#ifdef SPECULARTERM
vec3 finalSpecular=specularBase;finalSpecular=max(finalSpecular,0.0);vec3 finalSpecularScaled=finalSpecular*vLightingIntensity.x*vLightingIntensity.w;
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
finalSpecularScaled*=coloredEnergyConservationFactor;
#endif
#if defined(SHEEN) && defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)
finalSpecularScaled*=sheenOut.sheenAlbedoScaling;
#endif
#endif
#ifdef REFLECTION
vec3 finalRadiance=reflectionOut.environmentRadiance.rgb;finalRadiance*=colorSpecularEnvironmentReflectance;
#ifdef BENTNORMAL
float bentAO=saturate(getLuminance(aoOut.ambientOcclusionColor));
#ifdef ANISOTROPIC
vec3 reflectedDirection=reflect(-viewDirectionW,anisotropicOut.anisotropicNormal);
#else
vec3 reflectedDirection=reflect(-viewDirectionW,normalW);
#endif
finalRadiance*=mix(1.0,environmentBentNormalOcclusion(bentNormalW,reflectedDirection,normalW,NdotVUnclamped,bentAO,alphaG),bentNormalStrength);
#endif
vec3 finalRadianceScaled=finalRadiance*vLightingIntensity.z;
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
finalRadianceScaled*=coloredEnergyConservationFactor;
#endif
#if defined(SHEEN) && defined(ENVIRONMENTBRDF) && defined(SHEEN_ALBEDOSCALING)
finalRadianceScaled*=sheenOut.sheenAlbedoScaling;
#endif
#endif
#ifdef SHEEN
vec3 finalSheen=sheenBase*sheenOut.sheenColor;finalSheen=max(finalSheen,0.0);vec3 finalSheenScaled=finalSheen*vLightingIntensity.x*vLightingIntensity.w;
#if defined(CLEARCOAT) && defined(REFLECTION) && defined(ENVIRONMENTBRDF)
sheenOut.finalSheenRadianceScaled*=clearcoatOut.conservationFactor;
#if defined(CLEARCOAT_TINT)
sheenOut.finalSheenRadianceScaled*=clearcoatOut.absorption;
#endif
#endif
#endif
#ifdef CLEARCOAT
vec3 finalClearCoat=clearCoatBase;finalClearCoat=max(finalClearCoat,0.0);vec3 finalClearCoatScaled=finalClearCoat*vLightingIntensity.x*vLightingIntensity.w;
#if defined(ENVIRONMENTBRDF) && defined(MS_BRDF_ENERGY_CONSERVATION)
finalClearCoatScaled*=clearcoatOut.energyConservationFactorClearCoat;
#endif
#ifdef SS_REFRACTION
subSurfaceOut.finalRefraction*=clearcoatOut.conservationFactor;
#ifdef CLEARCOAT_TINT
subSurfaceOut.finalRefraction*=clearcoatOut.absorption;
#endif
#endif
#endif
#ifdef ALPHABLEND
float luminanceOverAlpha=0.0;
#if defined(REFLECTION) && defined(RADIANCEOVERALPHA)
luminanceOverAlpha+=getLuminance(finalRadianceScaled);
#if defined(CLEARCOAT)
luminanceOverAlpha+=getLuminance(clearcoatOut.finalClearCoatRadianceScaled);
#endif
#endif
#if defined(SPECULARTERM) && defined(SPECULAROVERALPHA)
luminanceOverAlpha+=getLuminance(finalSpecularScaled);
#endif
#if defined(CLEARCOAT) && defined(CLEARCOATOVERALPHA)
luminanceOverAlpha+=getLuminance(finalClearCoatScaled);
#endif
#if defined(RADIANCEOVERALPHA) || defined(SPECULAROVERALPHA) || defined(CLEARCOATOVERALPHA)
alpha=saturate(alpha+luminanceOverAlpha*luminanceOverAlpha);
#endif
#endif
`;N.IncludesShadersStore[dr]||(N.IncludesShadersStore[dr]=Lu);const mg={name:dr,shader:Lu},_r="pbrBlockFinalUnlitComponents",Pu=`vec3 finalDiffuse=diffuseBase;finalDiffuse*=surfaceAlbedo;
#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)
finalDiffuse*=subSurfaceOut.refractionOpacity;
#endif
#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)
finalDiffuse+=diffuseTransmissionBase;
#endif
finalDiffuse=max(finalDiffuse,0.0);finalDiffuse*=vLightingIntensity.x;vec3 finalAmbient=vAmbientColor;finalAmbient*=surfaceAlbedo.rgb;vec3 finalEmissive=vEmissiveColor;
#ifdef EMISSIVE
vec3 emissiveColorTex=TEXRD(emissiveSampler,vEmissiveUV+uvOffset).rgb;
#ifdef GAMMAEMISSIVE
finalEmissive*=toLinearSpace(emissiveColorTex.rgb);
#else
finalEmissive*=emissiveColorTex.rgb;
#endif
finalEmissive*= vEmissiveInfos.y;
#endif
finalEmissive*=vLightingIntensity.y;
#ifdef AMBIENT
vec3 ambientOcclusionForDirectDiffuse=mix(vec3(1.),aoOut.ambientOcclusionColor,vAmbientInfos.w);
#else
vec3 ambientOcclusionForDirectDiffuse=aoOut.ambientOcclusionColor;
#endif
finalAmbient*=aoOut.ambientOcclusionColor;finalDiffuse*=ambientOcclusionForDirectDiffuse;
`;N.IncludesShadersStore[_r]||(N.IncludesShadersStore[_r]=Pu);const gg={name:_r,shader:Pu},mr="pbrBlockFinalColorComposition",Fu=`vec4 finalColor=vec4(
#ifndef UNLIT
#ifdef REFLECTION
finalIrradiance +
#endif
#ifdef SPECULARTERM
finalSpecularScaled +
#endif
#ifdef SHEEN
finalSheenScaled +
#endif
#ifdef CLEARCOAT
finalClearCoatScaled +
#endif
#ifdef REFLECTION
finalRadianceScaled +
#if defined(SHEEN) && defined(ENVIRONMENTBRDF)
sheenOut.finalSheenRadianceScaled +
#endif
#ifdef CLEARCOAT
clearcoatOut.finalClearCoatRadianceScaled +
#endif
#endif
#ifdef SS_REFRACTION
subSurfaceOut.finalRefraction +
#endif
#endif
finalAmbient +
finalDiffuse,
alpha);
#ifdef LIGHTMAP
#ifndef LIGHTMAPEXCLUDED
#ifdef USELIGHTMAPASSHADOWMAP
finalColor.rgb*=lightmapColor.rgb;
#else
finalColor.rgb+=lightmapColor.rgb;
#endif
#endif
#endif
finalColor.rgb+=finalEmissive;
#define CUSTOM_FRAGMENT_BEFORE_FOG
finalColor=max(finalColor,0.0);
`;N.IncludesShadersStore[mr]||(N.IncludesShadersStore[mr]=Fu);const pg={name:mr,shader:Fu},gr="pbrBlockPrePass",Bu=`#if SCENE_MRT_COUNT>0
#ifdef ALPHATEST
float writeGeometryInfo=1.0;
#else
float writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;
#endif
#ifdef PREPASS_POSITION
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));
#endif
#ifdef PREPASS_OBJECT_ID
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_OBJECT_ID_INDEX,encodeObjectId(objectId)*writeGeometryInfo);
#endif
#ifdef PREPASS_MESH_BLEND_TAG
meshBlendTagOutput=writeGeometryInfo>0.0 ? uvec4(uint(meshBlendTag),0u,0u,0u) : uvec4(0u);
#endif
#ifdef PREPASS_LOCAL_POSITION
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_LOCAL_POSITION_INDEX,vec4(vPosition,writeGeometryInfo));
#endif
#if defined(PREPASS_VELOCITY)
vec2 a=(vCurrentPosition.xy/vCurrentPosition.w)*0.5+0.5;vec2 b=(vPreviousPosition.xy/vPreviousPosition.w)*0.5+0.5;vec2 velocity=abs(a-b);velocity=vec2(pow(velocity.x,1.0/3.0),pow(velocity.y,1.0/3.0))*sign(a-b)*0.5+0.5;WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_VELOCITY_INDEX,vec4(velocity,0.0,writeGeometryInfo));
#elif defined(PREPASS_VELOCITY_LINEAR)
vec2 velocity=vec2(0.5)*((vPreviousPosition.xy/vPreviousPosition.w)-(vCurrentPosition.xy/vCurrentPosition.w));WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_VELOCITY_LINEAR_INDEX,vec4(velocity,0.0,writeGeometryInfo));
#endif
#ifdef PREPASS_ALBEDO
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_ALBEDO_INDEX,vec4(surfaceAlbedo,writeGeometryInfo));
#endif
#ifdef PREPASS_ALBEDO_SQRT
vec3 sqAlbedo=sqrt(surfaceAlbedo); 
#endif
#ifdef PREPASS_IRRADIANCE_LEGACY
vec3 irradiance=finalDiffuse;
#ifndef UNLIT
#ifdef REFLECTION
irradiance+=finalIrradiance;
#endif
#endif
#ifdef SS_SCATTERING
#ifdef PREPASS_COLOR
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,vec4(finalColor.rgb-irradiance,finalColor.a)); 
#endif
irradiance/=sqAlbedo;
#else
#ifdef PREPASS_COLOR
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,finalColor); 
#endif
float scatteringDiffusionProfile=255.;
#endif
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_IRRADIANCE_LEGACY_INDEX,vec4(clamp(irradiance,vec3(0.),vec3(1.)),writeGeometryInfo*scatteringDiffusionProfile/255.)); 
#else
#ifdef PREPASS_IRRADIANCE
vec3 irradiance=finalDiffuse;
#ifndef UNLIT
#ifdef REFLECTION
irradiance+=finalIrradiance;
#endif
#endif
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_IRRADIANCE_INDEX,vec4(irradiance,writeGeometryInfo));
#endif
#if defined(PREPASS_COLOR)
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,vec4(finalColor.rgb,finalColor.a));
#endif
#endif
#ifdef PREPASS_DEPTH
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_DEPTH_INDEX,vec4(vViewPos.z,0.0,0.0,writeGeometryInfo)); 
#endif
#ifdef PREPASS_SCREENSPACE_DEPTH
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_SCREENSPACE_DEPTH_INDEX,vec4(gl_FragCoord.z,0.0,0.0,writeGeometryInfo));
#endif
#ifdef PREPASS_NORMALIZED_VIEW_DEPTH
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_NORMALIZED_VIEW_DEPTH_INDEX,vec4(vNormViewDepth,0.0,0.0,writeGeometryInfo));
#endif
#ifdef PREPASS_NORMAL
#ifdef PREPASS_NORMAL_WORLDSPACE
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_NORMAL_INDEX,vec4(normalW,writeGeometryInfo));
#else
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_NORMAL_INDEX,vec4(normalize((view*vec4(normalW,0.0)).rgb),writeGeometryInfo));
#endif
#endif
#ifdef PREPASS_WORLD_NORMAL
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_WORLD_NORMAL_INDEX,vec4(normalW*0.5+0.5,writeGeometryInfo)); 
#endif
#ifdef PREPASS_ALBEDO_SQRT
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_ALBEDO_SQRT_INDEX,vec4(sqAlbedo,writeGeometryInfo)); 
#endif
#ifdef PREPASS_REFLECTIVITY
#ifndef UNLIT
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_REFLECTIVITY_INDEX,vec4(specularEnvironmentR0,microSurface)*writeGeometryInfo);
#else
WRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_REFLECTIVITY_INDEX,vec4( 0.0,0.0,0.0,1.0 )*writeGeometryInfo);
#endif
#endif
#endif
`;N.IncludesShadersStore[gr]||(N.IncludesShadersStore[gr]=Bu);const Eg={name:gr,shader:Bu},pr="pbrPixelShader",Uu=`#define PBR_FRAGMENT_SHADER
#define CUSTOM_FRAGMENT_EXTENSION
#if defined(BUMP) || defined(BENTNORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)
#extension GL_OES_standard_derivatives : enable
#endif
#ifdef LODBASEDMICROSFURACE
#extension GL_EXT_shader_texture_lod : enable
#endif
#define CUSTOM_FRAGMENT_BEGIN
#ifdef LOGARITHMICDEPTH
#extension GL_EXT_frag_depth : enable
#endif
#if SCENE_MRT_COUNT>0
#include<prePassDeclaration>[SCENE_MRT_COUNT]
#endif
precision highp float;
#include<oitDeclaration>
#ifndef FROMLINEARSPACE
#define FROMLINEARSPACE
#endif
#include<__decl__pbrFragment>
#include<pbrFragmentExtraDeclaration>
#include<__decl__lightFragment>[0..maxSimultaneousLights]
#include<pbrFragmentSamplersDeclaration>
#include<imageProcessingDeclaration>
#include<clipPlaneFragmentDeclaration>
#include<logDepthDeclaration>
#include<fogFragmentDeclaration>
#include<textureRepetitionFunctions>
#include<helperFunctions>
#include<subSurfaceScatteringFunctions>
#include<importanceSampling>
#include<pbrHelperFunctions>
#include<imageProcessingFunctions>
#include<shadowsFragmentFunctions>
#include<harmonicsFunctions>
#include<pbrDirectLightingSetupFunctions>
#include<pbrDirectLightingFalloffFunctions>
#include<pbrBRDFFunctions>
#include<hdrFilteringFunctions>
#include<pbrDirectLightingFunctions>
#include<pbrIBLFunctions>
#include<bumpFragmentMainFunctions>
#include<bumpFragmentFunctions>
#ifdef REFLECTION
#include<reflectionFunction>
#endif
#define CUSTOM_FRAGMENT_DEFINITIONS
#include<pbrBlockAlbedoOpacity>
#include<pbrBlockReflectivity>
#include<pbrBlockAmbientOcclusion>
#include<pbrBlockAlphaFresnel>
#include<pbrBlockAnisotropic>
#include<pbrBlockReflection>
#include<pbrBlockSheen>
#include<pbrBlockClearcoat>
#include<pbrBlockIridescence>
#include<pbrBlockSubSurface>
#include<pbrClusteredLightingFunctions>
void main(void) {
#define CUSTOM_FRAGMENT_MAIN_BEGIN
#include<clipPlaneFragment>
#include<pbrBlockNormalGeometric>
#ifdef BENTNORMAL
vec3 bentNormalBaseW=normalW;
#endif
#include<bumpFragment>
#ifdef BENTNORMAL
#if defined(TANGENT) && defined(NORMAL) && BENTNORMALDIRECTUV==1 && (!defined(BUMP) || BUMPDIRECTUV==1) && !defined(NONUNIFORMSCALING) && !defined(THIN_INSTANCES)
mat3 bentNormalTBN=vTBN;
#else
vec2 bentNormalUV=gl_FrontFacing ? vBentNormalUV : -vBentNormalUV;mat3 bentNormalTBN=cotangent_frame(bentNormalBaseW,vPositionW,bentNormalUV,vTangentSpaceParams);
#endif
vec3 bentNormalW=normalize(bentNormalTBN*(TEXRD(bentNormalSampler,vBentNormalUV+uvOffset).rgb*2.0-1.0));float bentNormalStrength=saturate(vBentNormalInfos.y);
#endif
#include<pbrBlockNormalFinal>
albedoOpacityOutParams albedoOpacityOut;
#ifdef ALBEDO
vec4 albedoTexture=TEXRD(albedoSampler,vAlbedoUV+uvOffset);
#endif
#ifdef BASE_WEIGHT
vec4 baseWeightTexture=TEXRD(baseWeightSampler,vBaseWeightUV+uvOffset);
#endif
#ifdef OPACITY
vec4 opacityMap=TEXRD(opacitySampler,vOpacityUV+uvOffset);
#endif
#ifdef DECAL
vec4 decalColor=texture2D(decalSampler,vDecalUV+uvOffset);
#endif
albedoOpacityOut=albedoOpacityBlock(
vAlbedoColor
#ifdef ALBEDO
,albedoTexture
,vAlbedoInfos
#endif
,baseWeight
#ifdef BASE_WEIGHT
,baseWeightTexture
,vBaseWeightInfos
#endif
#ifdef OPACITY
,opacityMap
,vOpacityInfos
#endif
#ifdef DETAIL
,detailColor
,vDetailInfos
#endif
#ifdef DECAL
,decalColor
,vDecalInfos
#endif
);vec3 surfaceAlbedo=albedoOpacityOut.surfaceAlbedo;float alpha=albedoOpacityOut.alpha;
#define CUSTOM_FRAGMENT_UPDATE_ALPHA
#include<depthPrePass>
#define CUSTOM_FRAGMENT_BEFORE_LIGHTS
ambientOcclusionOutParams aoOut;
#ifdef AMBIENT
vec3 ambientOcclusionColorMap=TEXRD(ambientSampler,vAmbientUV+uvOffset).rgb;
#endif
aoOut=ambientOcclusionBlock(
#ifdef AMBIENT
ambientOcclusionColorMap,
vAmbientInfos
#endif
);
#include<pbrBlockLightmapInit>
#ifdef UNLIT
vec3 diffuseBase=vec3(1.,1.,1.);
#else 
vec3 baseColor=surfaceAlbedo;reflectivityOutParams reflectivityOut;
#if defined(REFLECTIVITY)
vec4 surfaceMetallicOrReflectivityColorMap=TEXRD(reflectivitySampler,vReflectivityUV+uvOffset);vec4 baseReflectivity=surfaceMetallicOrReflectivityColorMap;
#ifndef METALLICWORKFLOW
#ifdef REFLECTIVITY_GAMMA
surfaceMetallicOrReflectivityColorMap=toLinearSpace(surfaceMetallicOrReflectivityColorMap);
#endif
surfaceMetallicOrReflectivityColorMap.rgb*=vReflectivityInfos.y;
#endif
#endif
#if defined(MICROSURFACEMAP)
vec4 microSurfaceTexel=TEXRD(microSurfaceSampler,vMicroSurfaceSamplerUV+uvOffset)*vMicroSurfaceSamplerInfos.y;
#endif
#ifdef METALLICWORKFLOW
vec4 metallicReflectanceFactors=vMetallicReflectanceFactors;
#ifdef REFLECTANCE
vec4 reflectanceFactorsMap=TEXRD(reflectanceSampler,vReflectanceUV+uvOffset);
#ifdef REFLECTANCE_GAMMA
reflectanceFactorsMap=toLinearSpace(reflectanceFactorsMap);
#endif
metallicReflectanceFactors.rgb*=reflectanceFactorsMap.rgb;
#endif
#ifdef METALLIC_REFLECTANCE
vec4 metallicReflectanceFactorsMap=TEXRD(metallicReflectanceSampler,vMetallicReflectanceUV+uvOffset);
#ifdef METALLIC_REFLECTANCE_GAMMA
metallicReflectanceFactorsMap=toLinearSpace(metallicReflectanceFactorsMap);
#endif
#ifndef METALLIC_REFLECTANCE_USE_ALPHA_ONLY
metallicReflectanceFactors.rgb*=metallicReflectanceFactorsMap.rgb;
#endif
metallicReflectanceFactors.a*=metallicReflectanceFactorsMap.a;
#endif
#endif
#ifdef BASE_DIFFUSE_ROUGHNESS
float baseDiffuseRoughnessTexture=TEXRD(baseDiffuseRoughnessSampler,vBaseDiffuseRoughnessUV+uvOffset).r;
#endif
reflectivityOut=reflectivityBlock(
vReflectivityColor
#ifdef METALLICWORKFLOW
,surfaceAlbedo
,metallicReflectanceFactors
#endif
,baseDiffuseRoughness
#ifdef BASE_DIFFUSE_ROUGHNESS
,baseDiffuseRoughnessTexture
,vBaseDiffuseRoughnessInfos
#endif
#ifdef REFLECTIVITY
,vReflectivityInfos
,surfaceMetallicOrReflectivityColorMap
#endif
#if defined(METALLICWORKFLOW) && defined(REFLECTIVITY) && defined(AOSTOREINMETALMAPRED)
,aoOut.ambientOcclusionColor
#endif
#ifdef MICROSURFACEMAP
,microSurfaceTexel
#endif
#ifdef DETAIL
,detailColor
,vDetailInfos
#endif
);float microSurface=reflectivityOut.microSurface;float roughness=reflectivityOut.roughness;float diffuseRoughness=reflectivityOut.diffuseRoughness;
#ifdef METALLICWORKFLOW
surfaceAlbedo=reflectivityOut.surfaceAlbedo;
#endif
#if defined(METALLICWORKFLOW) && defined(REFLECTIVITY) && defined(AOSTOREINMETALMAPRED)
aoOut.ambientOcclusionColor=reflectivityOut.ambientOcclusionColor;
#endif
#ifdef ALPHAFRESNEL
#if defined(ALPHATEST) || defined(ALPHABLEND)
alphaFresnelOutParams alphaFresnelOut;alphaFresnelOut=alphaFresnelBlock(
normalW,
viewDirectionW,
alpha,
microSurface
);alpha=alphaFresnelOut.alpha;
#endif
#endif
#include<pbrBlockGeometryInfo>
#ifdef ANISOTROPIC
anisotropicOutParams anisotropicOut;
#ifdef ANISOTROPIC_TEXTURE
vec3 anisotropyMapData=TEXRD(anisotropySampler,vAnisotropyUV+uvOffset).rgb*vAnisotropyInfos.y;
#endif
anisotropicOut=anisotropicBlock(
vAnisotropy,
roughness,
#ifdef ANISOTROPIC_TEXTURE
anisotropyMapData,
#endif
TBN,
normalW,
viewDirectionW
);
#endif
#ifdef REFLECTION
reflectionOutParams reflectionOut;
#ifndef USE_CUSTOM_REFLECTION
reflectionOut=reflectionBlock(
vPositionW
,normalW
,alphaG
,vReflectionMicrosurfaceInfos
,vReflectionInfos
,vReflectionColor
#ifdef ANISOTROPIC
,anisotropicOut
#endif
#if defined(LODINREFLECTIONALPHA) && !defined(REFLECTIONMAP_SKYBOX)
,NdotVUnclamped
#endif
#ifdef LINEARSPECULARREFLECTION
,roughness
#endif
,reflectionSampler
#if defined(NORMAL) && defined(USESPHERICALINVERTEX)
,vEnvironmentIrradiance
#endif
#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defined(USEIRRADIANCEMAP) && defined(REFLECTIONMAP_3D))
,reflectionMatrix
#endif
#ifdef USEIRRADIANCEMAP
,irradianceSampler
#ifdef USE_IRRADIANCE_DOMINANT_DIRECTION
,vReflectionDominantDirection
#endif
#endif
#ifndef LODBASEDMICROSFURACE
,reflectionSamplerLow
,reflectionSamplerHigh
#endif
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
#endif
,viewDirectionW
,diffuseRoughness
,baseColor
);
#else
#define CUSTOM_REFLECTION
#endif
#endif
#include<pbrBlockReflectance0>
#ifdef SHEEN
sheenOutParams sheenOut;
#ifdef SHEEN_TEXTURE
vec4 sheenMapData=TEXRD(sheenSampler,vSheenUV+uvOffset);
#endif
#if defined(SHEEN_ROUGHNESS) && defined(SHEEN_TEXTURE_ROUGHNESS) && !defined(SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE)
vec4 sheenMapRoughnessData=TEXRD(sheenRoughnessSampler,vSheenRoughnessUV+uvOffset)*vSheenInfos.w;
#endif
sheenOut=sheenBlock(
vSheenColor
#ifdef SHEEN_ROUGHNESS
,vSheenRoughness
#if defined(SHEEN_TEXTURE_ROUGHNESS) && !defined(SHEEN_USE_ROUGHNESS_FROM_MAINTEXTURE)
,sheenMapRoughnessData
#endif
#endif
,roughness
#ifdef SHEEN_TEXTURE
,sheenMapData
,vSheenInfos.y
#endif
,reflectanceF0
#ifdef SHEEN_LINKWITHALBEDO
,baseColor
,surfaceAlbedo
#endif
#ifdef ENVIRONMENTBRDF
,NdotV
,environmentBrdf
#endif
#if defined(REFLECTION) && defined(ENVIRONMENTBRDF)
,AARoughnessFactors
,vReflectionMicrosurfaceInfos
,vReflectionInfos
,vReflectionColor
,vLightingIntensity
,reflectionSampler
,reflectionOut.reflectionCoords
,NdotVUnclamped
#ifndef LODBASEDMICROSFURACE
,reflectionSamplerLow
,reflectionSamplerHigh
#endif
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
#if !defined(REFLECTIONMAP_SKYBOX) && defined(RADIANCEOCCLUSION)
,seo
#endif
#if !defined(REFLECTIONMAP_SKYBOX) && defined(HORIZONOCCLUSION) && defined(BUMP) && defined(REFLECTIONMAP_3D)
,eho
#endif
#endif
);
#ifdef SHEEN_LINKWITHALBEDO
surfaceAlbedo=sheenOut.surfaceAlbedo;
#endif
#endif
#ifdef CLEARCOAT
#ifdef CLEARCOAT_TEXTURE
vec2 clearCoatMapData=TEXRD(clearCoatSampler,vClearCoatUV+uvOffset).rg*vClearCoatInfos.y;
#endif
#endif
#ifdef IRIDESCENCE
iridescenceOutParams iridescenceOut;
#ifdef IRIDESCENCE_TEXTURE
vec2 iridescenceMapData=TEXRD(iridescenceSampler,vIridescenceUV+uvOffset).rg*vIridescenceInfos.y;
#endif
#ifdef IRIDESCENCE_THICKNESS_TEXTURE
vec2 iridescenceThicknessMapData=TEXRD(iridescenceThicknessSampler,vIridescenceThicknessUV+uvOffset).rg*vIridescenceInfos.w;
#endif
iridescenceOut=iridescenceBlock(
vIridescenceParams
,NdotV
,specularEnvironmentR0
#ifdef IRIDESCENCE_TEXTURE
,iridescenceMapData
#endif
#ifdef IRIDESCENCE_THICKNESS_TEXTURE
,iridescenceThicknessMapData
#endif
#ifdef CLEARCOAT
,NdotVUnclamped
,vClearCoatParams
#ifdef CLEARCOAT_TEXTURE
,clearCoatMapData
#endif
#endif
);float iridescenceIntensity=iridescenceOut.iridescenceIntensity;specularEnvironmentR0=iridescenceOut.specularEnvironmentR0;
#endif
clearcoatOutParams clearcoatOut;
#ifdef CLEARCOAT
#if defined(CLEARCOAT_TEXTURE_ROUGHNESS) && !defined(CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE)
vec4 clearCoatMapRoughnessData=TEXRD(clearCoatRoughnessSampler,vClearCoatRoughnessUV+uvOffset)*vClearCoatInfos.w;
#endif
#if defined(CLEARCOAT_TINT) && defined(CLEARCOAT_TINT_TEXTURE)
vec4 clearCoatTintMapData=TEXRD(clearCoatTintSampler,vClearCoatTintUV+uvOffset);
#endif
#ifdef CLEARCOAT_BUMP
vec4 clearCoatBumpMapData=TEXRD(clearCoatBumpSampler,vClearCoatBumpUV+uvOffset);
#endif
clearcoatOut=clearcoatBlock(
vPositionW
,geometricNormalW
,viewDirectionW
,vClearCoatParams
#if defined(CLEARCOAT_TEXTURE_ROUGHNESS) && !defined(CLEARCOAT_USE_ROUGHNESS_FROM_MAINTEXTURE)
,clearCoatMapRoughnessData
#endif
,specularEnvironmentR0
#ifdef CLEARCOAT_TEXTURE
,clearCoatMapData
#endif
#ifdef CLEARCOAT_TINT
,vClearCoatTintParams
,clearCoatColorAtDistance
,vClearCoatRefractionParams
#ifdef CLEARCOAT_TINT_TEXTURE
,clearCoatTintMapData
#endif
#endif
#ifdef CLEARCOAT_BUMP
,vClearCoatBumpInfos
,clearCoatBumpMapData
,vClearCoatBumpUV
#if defined(TANGENT) && defined(NORMAL)
,vTBN
#else
,vClearCoatTangentSpaceParams
#endif
#ifdef OBJECTSPACE_NORMALMAP
,normalMatrix
#endif
#endif
#if defined(FORCENORMALFORWARD) && defined(NORMAL)
,faceNormal
#endif
#ifdef REFLECTION
,vReflectionMicrosurfaceInfos
,vReflectionInfos
,vReflectionColor
,vLightingIntensity
,reflectionSampler
#ifndef LODBASEDMICROSFURACE
,reflectionSamplerLow
,reflectionSamplerHigh
#endif
#ifdef REALTIME_FILTERING
,vReflectionFilteringInfo
#endif
#endif
#if defined(CLEARCOAT_BUMP) || defined(TWOSIDEDLIGHTING)
,(gl_FrontFacing ? 1. : -1.)
#endif
);
#else
clearcoatOut.specularEnvironmentR0=specularEnvironmentR0;
#endif
#include<pbrBlockReflectance>
subSurfaceOutParams subSurfaceOut;
#ifdef SUBSURFACE
#ifdef SS_THICKNESSANDMASK_TEXTURE
vec4 thicknessMap=TEXRD(thicknessSampler,vThicknessUV+uvOffset);
#endif
#ifdef SS_REFRACTIONINTENSITY_TEXTURE
vec4 refractionIntensityMap=TEXRD(refractionIntensitySampler,vRefractionIntensityUV+uvOffset);
#endif
#ifdef SS_TRANSLUCENCYINTENSITY_TEXTURE
vec4 translucencyIntensityMap=TEXRD(translucencyIntensitySampler,vTranslucencyIntensityUV+uvOffset);
#endif
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE
vec4 translucencyColorMap=TEXRD(translucencyColorSampler,vTranslucencyColorUV+uvOffset);
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE_GAMMA
translucencyColorMap=toLinearSpace(translucencyColorMap);
#endif
#endif
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
vec3 vSpecularEnvironmentReflectance=vec3(max(colorSpecularEnvironmentReflectance.r,max(colorSpecularEnvironmentReflectance.g,colorSpecularEnvironmentReflectance.b)));
#endif
subSurfaceOut=subSurfaceBlock(
vSubSurfaceIntensity
,vThicknessParam
,vTintColor
,normalW
#ifdef LEGACY_SPECULAR_ENERGY_CONSERVATION
,vSpecularEnvironmentReflectance
#else
,baseSpecularEnvironmentReflectance
#endif
#ifdef SS_THICKNESSANDMASK_TEXTURE
,thicknessMap
#endif
#ifdef SS_REFRACTIONINTENSITY_TEXTURE
,refractionIntensityMap
#endif
#ifdef SS_TRANSLUCENCYINTENSITY_TEXTURE
,translucencyIntensityMap
#endif
#ifdef REFLECTION
#ifdef SS_TRANSLUCENCY
,reflectionMatrix
#ifdef USESPHERICALFROMREFLECTIONMAP
#if !defined(NORMAL) || !defined(USESPHERICALINVERTEX)
,reflectionOut.irradianceVector
#endif
#if defined(REALTIME_FILTERING)
,reflectionSampler
,vReflectionFilteringInfo
#ifdef IBL_CDF_FILTERING
,icdfSampler
#endif
#endif
#endif
#ifdef USEIRRADIANCEMAP
,irradianceSampler
#endif
#endif
#endif
#if defined(SS_REFRACTION) || defined(SS_TRANSLUCENCY)
,surfaceAlbedo
#endif
#ifdef SS_REFRACTION
,vPositionW
,viewDirectionW
,view
,vRefractionInfos
,refractionMatrix
,vRefractionMicrosurfaceInfos
,vLightingIntensity
#ifdef SS_LINKREFRACTIONTOTRANSPARENCY
,alpha
#endif
#ifdef SS_LODINREFRACTIONALPHA
,NdotVUnclamped
#endif
#ifdef SS_LINEARSPECULARREFRACTION
,roughness
#endif
,alphaG
,refractionSampler
#ifndef LODBASEDMICROSFURACE
,refractionSamplerLow
,refractionSamplerHigh
#endif
#ifdef ANISOTROPIC
,anisotropicOut
#endif
#ifdef REALTIME_FILTERING
,vRefractionFilteringInfo
#endif
#ifdef SS_USE_LOCAL_REFRACTIONMAP_CUBIC
,vRefractionPosition
,vRefractionSize
#endif
#ifdef SS_DISPERSION
,dispersion
#endif
#endif
#ifdef SS_TRANSLUCENCY
,vDiffusionDistance
,vTranslucencyColor
#ifdef SS_TRANSLUCENCYCOLOR_TEXTURE
,translucencyColorMap
#endif
#endif
);
#ifdef SS_REFRACTION
surfaceAlbedo=subSurfaceOut.surfaceAlbedo;
#ifdef SS_LINKREFRACTIONTOTRANSPARENCY
alpha=subSurfaceOut.alpha;
#endif
#endif
#else
subSurfaceOut.specularEnvironmentReflectance=colorSpecularEnvironmentReflectance;
#endif
#include<pbrBlockDirectLighting>
#include<lightFragment>[0..maxSimultaneousLights]
#include<pbrBlockFinalLitComponents>
#endif 
#include<pbrBlockFinalUnlitComponents>
#define CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION
#include<pbrBlockFinalColorComposition>
#include<logDepthFragment>
#include<fogFragment>(color,finalColor)
#include<pbrBlockImageProcessing>
#define CUSTOM_FRAGMENT_BEFORE_FRAGCOLOR
#ifdef PREPASS
#include<pbrBlockPrePass>
#endif
#if !defined(PREPASS) || defined(WEBGL2)
gl_FragColor=finalColor;
#endif
#include<oitFragment>
#if ORDER_INDEPENDENT_TRANSPARENCY
if (fragDepth==nearestDepth) {frontColor.rgb+=finalColor.rgb*finalColor.a*alphaMultiplier;frontColor.a=1.0-alphaMultiplier*(1.0-finalColor.a);} else {backColor+=finalColor;}
#endif
#include<pbrDebug>
#define CUSTOM_FRAGMENT_MAIN_END
}
`;N.ShadersStore[pr]||(N.ShadersStore[pr]=Uu);const Tg=[Xh,Wh,gm,pm,Ym,qc,Af,ou,vf,Em,Tm,Am,Z_,Km,$_,Qm,Im,q_,Ml,zh,Sm,xl,vm,Rm,Cm,xm,Mm,Jc,bm,Dm,Nm,df,ym,Om,em,j_,J_,tm,qm,jm,Zm,Jm,$m,eg,tg,ig,sg,ng,rg,ag,og,lg,im,Lm,sm,cg,Pm,fg,ug,hg,dg,_g,mg,gg,pg,Yh,Kh,Fm,Eg,Bm,Um];for(const a of Tg)N.IncludesShadersStore[a.name]||(N.IncludesShadersStore[a.name]=a.shader);const Ag={name:pr,shader:Uu};var Ig=Object.freeze({__proto__:null,pbrPixelShader:Ag});
