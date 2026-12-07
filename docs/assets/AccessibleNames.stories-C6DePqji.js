import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,d as n,l as r,n as i,p as a,r as o,s}from"./stories-DE80VhpN.js";function c(){let e=new a;e.setConfig({markerStatus:{alert:{...e.markerStatus.alert,url:`#sensor-details`}},accessibility:{clusterAriaLabel:e=>`Group of ${e.childCount} elements`}});let i=new n(e);i.init(`iotMap`),new r(i,e).addMarkers(u),new s(i,e).addUserMarker(d),new t(i,e).addPath(f),new o(i,e).addArea(p),removeEventListener(`DOMContentLoaded`,c)}var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{i(),l=`
  <p>Use Tab to reach Sensor 1, then Enter or Space to open its popup.
  Tab reaches the link; Escape closes the popup. Cluster popups open on focus or hover.</p>
  <div id="iotMap" style="width: 1280px; height: 720px"></div>
  <section id="sensor-details" tabindex="-1">
    <h2>Sensor 1 details</h2>
    <p>Temperature: 32 degrees Celsius. Alert threshold: 30 degrees Celsius.</p>
  </section>`,u=[{id:`alone`,location:{lat:44.895,lng:4.87},ariaLabel:`Sensor 1, temperature alert`,popup:{title:`Sensor 1`,body:`Temperature alert: 32 degrees Celsius.<br><a href="#sensor-details">View sensor details</a>`}},{id:`c1`,location:{lat:44.885,lng:4.89},status:`alert`},{id:`c2`,location:{lat:44.8852,lng:4.8903},status:`alert`},{id:`c3`,location:{lat:44.8854,lng:4.8906},status:`alert`}],d={location:{lat:44.89,lng:4.88},direction:45,accuracy:100,ariaLabel:`Your position`},f={id:`path`,points:[{lat:44.88,lng:4.87},{lat:44.882,lng:4.875},{lat:44.881,lng:4.88}],positions:[{lat:44.882,lng:4.875}],ariaLabel:`Delivery route`,iconsAriaLabel:{start:`Route start`,end:`Route end`,position:`Intermediate stop`}},p={id:`area`,points:[{lat:44.9,lng:4.895},{lat:44.9,lng:4.9},{lat:44.896,lng:4.9}],ariaLabel:`Restricted area`},m={title:`AccessibleNames`,parameters:{layout:`fullscreen`}},h={render:()=>(addEventListener(`DOMContentLoaded`,c),l)},g=[`AccessibleNames`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => {
    addEventListener("DOMContentLoaded", update);
    return template;
  }
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AccessibleNames,g as __namedExportsOrder,m as default};