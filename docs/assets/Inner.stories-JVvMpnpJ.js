import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,l as n,n as r,p as i}from"./stories-DE80VhpN.js";function a(){let e=new i,r=new t(e),o=new n(r,e);r.init(`iotMap`),o.addMarkers(s),removeEventListener(`DOMContentLoaded`,a)}var o,s,c,l,u;function d(){return(d=e((()=>{r(),o=`<div id="iotMap" style="width: 1280px; height: 720px"></div>`,s=[{id:`s1`,location:[44.895,4.87],shape:{type:0,color:`#FFCC00`,anchored:!1,plain:!1,accuracy:150,direction:0},inner:{color:`green`,label:`J`,icon:`iotmap-icons-temperature`}}],c={title:`Inner`,parameters:{layout:`fullscreen`}},l={argTypes:{innerColor:{control:{type:`color`,value:s[0].inner.color},name:`inner.color`},innerIcon:{control:{type:`text`,value:s[0].inner.icon},name:`inner.icon`},innerLabel:{control:{type:`text`,value:s[0].inner.label},name:`inner.label`},locationLatitude:{control:{step:.001,type:`number`,value:s[0].location[1]},name:`location.latitude`},locationLongitude:{control:{step:.001,type:`number`,value:s[0].location[0]},name:`location.longitude`},shapeAccuracy:{control:{step:20,type:`number`,value:s[0].shape.accuracy},name:`shape.accuracy`},shapeAnchored:{control:`boolean`,name:`shape.anchored`,value:s[0].shape.anchored},shapeColor:{control:{type:`color`,value:s[0].shape.color},name:`shape.color`},shapeDirection:{control:{max:360,min:0,step:10,type:`range`,value:s[0].shape.direction},name:`shape.direction`},shapePlain:{control:`boolean`,name:`shape.plain`,value:s[0].shape.plain},shapeType:{control:`radio`,name:`shape.type`,options:[`Circle`,`Square`],value:s[0].shape.type===0?`Circle`:`Square`}},render:e=>(e.innerColor!==void 0&&(s[0].inner.color=e.innerColor),e.innerIcon!==void 0&&(s[0].inner.icon=e.innerIcon),e.innerLabel!==void 0&&(s[0].inner.label=e.innerLabel),e.locationLatitude!==void 0&&(s[0].location[1]=e.locationLatitude),e.locationLongitude!==void 0&&(s[0].location[0]=e.locationLongitude),e.shapeAccuracy!==void 0&&(s[0].shape.accuracy=e.shapeAccuracy),e.shapeAnchored!==void 0&&(s[0].shape.anchored=e.shapeAnchored),e.shapeColor!==void 0&&(s[0].shape.color=e.shapeColor),e.shapeDirection!==void 0&&(s[0].shape.direction=e.shapeDirection),e.shapePlain!==void 0&&(s[0].shape.plain=e.shapePlain),e.shapeType!==void 0&&(s[0].shape.type=e.shapeType===`Circle`?0:1),addEventListener(`DOMContentLoaded`,a),o)},u=[`Inner`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
    shapeAccuracy: {
      control: {
        step: 20,
        type: "number",
        value: markersList[0].shape.accuracy
      },
      name: "shape.accuracy"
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
    shapeDirection: {
      control: {
        max: 360,
        min: 0,
        step: 10,
        type: "range",
        value: markersList[0].shape.direction
      },
      name: "shape.direction"
    },
    shapePlain: {
      control: "boolean",
      name: "shape.plain",
      value: markersList[0].shape.plain
    },
    shapeType: {
      control: "radio",
      name: "shape.type",
      options: ["Circle", "Square"],
      value: markersList[0].shape.type === 0 ? "Circle" : "Square"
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
    if (undefined !== args.shapeAccuracy) {
      markersList[0].shape.accuracy = args.shapeAccuracy;
    }
    if (undefined !== args.shapeAnchored) {
      markersList[0].shape.anchored = args.shapeAnchored;
    }
    if (undefined !== args.shapeColor) {
      markersList[0].shape.color = args.shapeColor;
    }
    if (undefined !== args.shapeDirection) {
      markersList[0].shape.direction = args.shapeDirection;
    }
    if (undefined !== args.shapePlain) {
      markersList[0].shape.plain = args.shapePlain;
    }
    if (undefined !== args.shapeType) {
      markersList[0].shape.type = args.shapeType === "Circle" ? 0 : 1;
    }
    addEventListener("DOMContentLoaded", update);
    return template;
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Inner,u as __namedExportsOrder,c as default};