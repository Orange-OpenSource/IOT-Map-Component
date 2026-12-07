import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{d as t,n,p as r,s as i}from"./stories-DE80VhpN.js";function a(){let e=new r,n=new t(e),o=new i(n,e);n.init(`iotMap`),o.addUserMarker(s),removeEventListener(`DOMContentLoaded`,a)}var o,s,c,l,u;function d(){return(d=e((()=>{n(),o=`<div id="iotMap" style="width: 1280px; height: 720px"></div>`,s={location:[44.895,4.87],direction:0,accuracy:150},c={title:`UserMarker`,parameters:{layout:`fullscreen`}},l={argTypes:{accuracy:{control:{step:20,type:`number`,value:s.accuracy},name:`accuracy`},direction:{control:{max:360,min:0,step:10,type:`range`,value:s.direction},name:`direction`},locationLatitude:{control:{step:.001,type:`number`,value:s.location[1]},name:`location.latitude`},locationLongitude:{control:{step:.001,type:`number`,value:s.location[0]},name:`location.longitude`}},render:e=>(e.accuracy!==void 0&&(s.accuracy=e.accuracy),e.direction!==void 0&&(s.direction=e.direction),e.locationLatitude!==void 0&&(s.location[1]=e.locationLatitude),e.locationLongitude!==void 0&&(s.location[0]=e.locationLongitude),addEventListener(`DOMContentLoaded`,a),o)},u=[`UserMarker`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  argTypes: {
    accuracy: {
      control: {
        step: 20,
        type: "number",
        value: userMarker.accuracy
      },
      name: "accuracy"
    },
    direction: {
      control: {
        max: 360,
        min: 0,
        step: 10,
        type: "range",
        value: userMarker.direction
      },
      name: "direction"
    },
    locationLatitude: {
      control: {
        step: 0.001,
        type: "number",
        value: userMarker.location[1]
      },
      name: "location.latitude"
    },
    locationLongitude: {
      control: {
        step: 0.001,
        type: "number",
        value: userMarker.location[0]
      },
      name: "location.longitude"
    }
  },
  render: args => {
    if (undefined !== args.accuracy) {
      userMarker.accuracy = args.accuracy;
    }
    if (undefined !== args.direction) {
      userMarker.direction = args.direction;
    }
    if (undefined !== args.locationLatitude) {
      userMarker.location[1] = args.locationLatitude;
    }
    if (undefined !== args.locationLongitude) {
      userMarker.location[0] = args.locationLongitude;
    }
    addEventListener("DOMContentLoaded", update);
    return template;
  }
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as UserMarker,u as __namedExportsOrder,c as default};