import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,l as n,n as r,p as i}from"./stories-DE80VhpN.js";function a(){let e=new i,r=new t(e),o=new n(r,e);r.init(`iotMap`),o.addMarkers(s),removeEventListener(`DOMContentLoaded`,a)}var o,s,c,l,u;function d(){return(d=e((()=>{r(),o=`<div id="iotMap" style="width: 1280px; height: 720px"></div>`,s=[{id:`s1`,location:[44.895,4.87],shape:{anchored:!1,color:`red`,percent:15}}],c={title:`Gauge`,parameters:{layout:`fullscreen`}},l={argTypes:{locationLatitude:{control:{step:.001,type:`number`,value:s[0].location[1]},name:`location.latitude`},locationLongitude:{control:{step:.001,type:`number`,value:s[0].location[0]},name:`location.longitude`},shapeAnchored:{control:`boolean`,name:`shape.anchored`,value:s[0].shape.anchored},shapeColor:{control:{type:`color`,value:s[0].shape.color},name:`shape.color`},shapePercent:{control:{max:100,min:0,step:1,type:`range`,value:s[0].shape.percent},name:`shape.percent`}},render:e=>(e.locationLatitude!==void 0&&(s[0].location[1]=e.locationLatitude),e.locationLongitude!==void 0&&(s[0].location[0]=e.locationLongitude),e.shapeAnchored!==void 0&&(s[0].shape.anchored=e.shapeAnchored),e.shapeColor!==void 0&&(s[0].shape.color=e.shapeColor),e.shapePercent!==void 0&&(s[0].shape.percent=e.shapePercent),addEventListener(`DOMContentLoaded`,a),o)},u=[`Gauge`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  argTypes: {
    locationLatitude: {
      control: {
        step: 0.001,
        type: "number",
        value: markersList[0].location[1]
      },
      name: "location.latitude"
    },
    locationLongitude: {
      control: {
        step: 0.001,
        type: "number",
        value: markersList[0].location[0]
      },
      name: "location.longitude"
    },
    shapeAnchored: {
      control: "boolean",
      name: "shape.anchored",
      value: markersList[0].shape.anchored
    },
    shapeColor: {
      control: {
        type: "color",
        value: markersList[0].shape.color
      },
      name: "shape.color"
    },
    shapePercent: {
      control: {
        max: 100,
        min: 0,
        step: 1,
        type: "range",
        value: markersList[0].shape.percent
      },
      name: "shape.percent"
    }
  },
  render: args => {
    if (undefined !== args.locationLatitude) {
      markersList[0].location[1] = args.locationLatitude;
    }
    if (undefined !== args.locationLongitude) {
      markersList[0].location[0] = args.locationLongitude;
    }
    if (undefined !== args.shapeAnchored) {
      markersList[0].shape.anchored = args.shapeAnchored;
    }
    if (undefined !== args.shapeColor) {
      markersList[0].shape.color = args.shapeColor;
    }
    if (undefined !== args.shapePercent) {
      markersList[0].shape.percent = args.shapePercent;
    }
    addEventListener("DOMContentLoaded", update);
    return template;
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Gauge,u as __namedExportsOrder,c as default};