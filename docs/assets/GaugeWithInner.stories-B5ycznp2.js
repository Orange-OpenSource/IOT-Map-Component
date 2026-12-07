import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,l as n,n as r,p as i}from"./stories-DE80VhpN.js";function a(){let e=new i,r=new t(e),o=new n(r,e);r.init(`iotMap`),o.addMarkers(s),removeEventListener(`DOMContentLoaded`,a)}var o,s,c,l,u;function d(){return(d=e((()=>{r(),o=`<div id="iotMap" style="width: 1280px; height: 720px"></div>`,s=[{id:`s1`,location:[44.895,4.87],shape:{anchored:!1,color:`red`,percent:15},inner:{color:`green`,label:`J`,icon:`iotmap-icons-temperature`}}],c={title:`GaugeWithInner`,parameters:{layout:`fullscreen`}},l={argTypes:{innerColor:{control:{type:`color`,value:s[0].inner.color},name:`inner.color`},innerIcon:{control:{type:`text`,value:s[0].inner.icon},name:`inner.icon`},innerLabel:{control:{type:`text`,value:s[0].inner.label},name:`inner.label`},locationLatitude:{control:{step:.001,type:`number`,value:s[0].location[1]},name:`location.latitude`},locationLongitude:{control:{step:.001,type:`number`,value:s[0].location[0]},name:`location.longitude`},shapeAnchored:{control:`boolean`,name:`shape.anchored`,value:s[0].shape.anchored},shapeColor:{control:{type:`color`,value:s[0].shape.color},name:`shape.color`},shapePercent:{control:{max:100,min:0,step:1,type:`range`,value:s[0].shape.percent},name:`shape.percent`}},render:e=>(e.innerColor!==void 0&&(s[0].inner.color=e.innerColor),e.innerIcon!==void 0&&(s[0].inner.icon=e.innerIcon),e.innerLabel!==void 0&&(s[0].inner.label=e.innerLabel),e.locationLatitude!==void 0&&(s[0].location[1]=e.locationLatitude),e.locationLongitude!==void 0&&(s[0].location[0]=e.locationLongitude),e.shapeAnchored!==void 0&&(s[0].shape.anchored=e.shapeAnchored),e.shapeColor!==void 0&&(s[0].shape.color=e.shapeColor),e.shapePercent!==void 0&&(s[0].shape.percent=e.shapePercent),addEventListener(`DOMContentLoaded`,a),o)},u=[`GaugeWithInner`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  argTypes: {
    innerColor: {
      control: {
        type: "color",
        value: markersList[0].inner.color
      },
      name: "inner.color"
    },
    innerIcon: {
      control: {
        type: "text",
        value: markersList[0].inner.icon
      },
      name: "inner.icon"
    },
    innerLabel: {
      control: {
        type: "text",
        value: markersList[0].inner.label
      },
      name: "inner.label"
    },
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
    if (undefined !== args.innerColor) {
      markersList[0].inner.color = args.innerColor;
    }
    if (undefined !== args.innerIcon) {
      markersList[0].inner.icon = args.innerIcon;
    }
    if (undefined !== args.innerLabel) {
      markersList[0].inner.label = args.innerLabel;
    }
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
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as GaugeWithInner,u as __namedExportsOrder,c as default};