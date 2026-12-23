import{j as e}from"./jsx-runtime-lwGtIXvq.js";import{A as d}from"./Invite-0V4zx4R3.js";import{c as H}from"./createStoryMetaSettingsDecorator-CY2iDGXb.js";import{M as t}from"./MenuItem-BZF12MKC.js";import{M as n}from"./useMenuItemKeyboardEvents-BbJXZifv.js";import{F as b}from"./Flex-BhX7PTxd.js";import{T as p}from"./Text-DlV9AIoK.js";const M=H({component:t,iconPropNamesArray:["icon","rightIcon"]}),J={title:"Components/Menu/MenuItem",component:t,argTypes:M.argTypes,decorators:M.decorators},K=B=>e.jsx(n,{children:e.jsx(t,{...B})}),i={render:K.bind({}),args:{title:"Menu item"},parameters:{docs:{liveEdit:{isEnabled:!1}}}},o={render:()=>e.jsxs(n,{children:[e.jsx(t,{title:"Regular menu item"}),e.jsx(t,{title:"Selected menu item",selected:!0}),e.jsx(t,{title:"Disabled menu item",disabled:!0})]})},l={render:()=>e.jsxs(b,{gap:"large",align:"start",justify:"start",children:[e.jsxs(b,{direction:"column",gap:"medium",children:[e.jsx(p,{children:"Left icon"}),e.jsxs(n,{children:[e.jsx(t,{title:"SVG icon",icon:d}),e.jsx(t,{title:"Font icon",icon:"fa fa-star",type:"font"})]})]}),e.jsxs(b,{direction:"column",gap:"medium",children:[e.jsx(p,{children:"Right icon"}),e.jsxs(n,{children:[e.jsx(t,{title:"SVG right icon",rightIcon:d}),e.jsx(t,{title:"Font right icon",rightIcon:"fa fa-star",rightType:"font"})]})]})]}),parameters:{docs:{liveEdit:{scope:{Activity:d}}}}},r={render:()=>e.jsx(n,{children:e.jsx(t,{title:"Menu item",label:"New"})}),parameters:{chromatic:{pauseAnimationAtEnd:!0}}},a={render:()=>e.jsxs(n,{children:[e.jsx(t,{title:"Opens on item hover",children:e.jsxs(n,{tabIndex:0,id:"sub-menu",children:[e.jsx(t,{title:"Sub menu item 1",onClick:()=>alert("clicked on sub menu item 1")}),e.jsx(t,{title:"Sub menu item 2",onClick:()=>alert("clicked on sub menu item 2")}),e.jsx(t,{title:"Sub menu item 3",onClick:()=>alert("clicked on sub menu item 3")})]})}),e.jsx(t,{title:"Opens on icon hover",splitMenuItem:!0,onClick:()=>alert("clicked on menu item"),children:e.jsxs(n,{tabIndex:0,id:"sub-menu",children:[e.jsx(t,{title:"Sub menu item 1",onClick:()=>alert("clicked on sub menu item 1")}),e.jsx(t,{title:"Sub menu item 2",onClick:()=>alert("clicked on sub menu item 2")}),e.jsx(t,{title:"Sub menu item 3",onClick:()=>alert("clicked on sub menu item 3")})]})})]}),name:"Sub menu"},s={render:()=>e.jsx("div",{style:{width:260,height:160,overflow:"auto",border:"1px solid var(--ui-border-color)"},children:e.jsxs(n,{children:[e.jsx(t,{title:"Inline submenu — clipped by the scroll container",children:e.jsxs(n,{tabIndex:0,id:"inline-sub-menu",children:[e.jsx(t,{title:"Sub menu item 1"}),e.jsx(t,{title:"Sub menu item 2"}),e.jsx(t,{title:"Sub menu item 3"})]})}),e.jsx(t,{title:"Portaled submenu — escapes the scroll container",shouldPortalSubMenu:!0,children:e.jsxs(n,{tabIndex:0,id:"portaled-sub-menu",children:[e.jsx(t,{title:"Sub menu item 1"}),e.jsx(t,{title:"Sub menu item 2"}),e.jsx(t,{title:"Sub menu item 3"})]})})]})}),name:"Portaled sub menu"},u={render:()=>e.jsxs(n,{children:[e.jsx(t,{title:"Change icon","aria-haspopup":"dialog",onClick:()=>alert("opens a dialog")}),e.jsx(t,{title:"Rename"})]}),name:"Opens a dialog"},m={render:()=>e.jsxs(n,{children:[e.jsx(t,{title:"short text"}),e.jsx(t,{title:"long text - bla bla bla bla bla bla bla bla bla bla bla"}),e.jsx(t,{title:"long text with sub menu - bla bla bla bla bla bla bla bla bla bla bla",children:e.jsxs(n,{tabIndex:0,id:"sub-menu",children:[e.jsx(t,{title:"Sub menu item 1"}),e.jsx(t,{title:"Sub menu item 2"}),e.jsx(t,{title:"Sub menu item 3"})]})})]})},c={render:()=>e.jsxs(n,{children:[e.jsx(t,{title:"Menu item with tooltip",tooltipContent:"I am tooltip"}),e.jsx(t,{title:"Disabled menu item with tooltip",disabled:!0,disableReason:"I am a disabled tooltip"}),e.jsx(t,{title:"I am a very very very very long text please hover me to get a tooltip"}),e.jsx(t,{title:"Menu item with bottom tooltip",tooltipContent:"I am tooltip",tooltipPosition:"bottom"}),e.jsx(t,{title:"Menu item with icon and tooltip",tooltipContent:"Menu item with icon and tooltip",tooltipPosition:"left",icon:d,type:"svg"})]}),name:"Tooltip",parameters:{docs:{liveEdit:{scope:{Activity:d}}}}};var x,I,h;i.parameters={...i.parameters,docs:{...(x=i.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: menuItemTemplate.bind({}),
  args: {
    title: "Menu item"
  },
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
}`,...(h=(I=i.parameters)==null?void 0:I.docs)==null?void 0:h.source}}};var j,g,S;o.parameters={...o.parameters,docs:{...(j=o.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => <Menu>
      <MenuItem title="Regular menu item" />
      <MenuItem title="Selected menu item" selected />
      <MenuItem title="Disabled menu item" disabled />
    </Menu>
}`,...(S=(g=o.parameters)==null?void 0:g.docs)==null?void 0:S.source}}};var v,f,y;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <Flex gap="large" align="start" justify="start">
      <Flex direction="column" gap="medium">
        <Text>Left icon</Text>
        <Menu>
          <MenuItem title="SVG icon" icon={Activity} />
          <MenuItem title="Font icon" icon="fa fa-star" type="font" />
        </Menu>
      </Flex>
      <Flex direction="column" gap="medium">
        <Text>Right icon</Text>
        <Menu>
          <MenuItem title="SVG right icon" rightIcon={Activity} />
          <MenuItem title="Font right icon" rightIcon="fa fa-star" rightType="font" />
        </Menu>
      </Flex>
    </Flex>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          Activity
        }
      }
    }
  }
}`,...(y=(f=l.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};var k,C,w;r.parameters={...r.parameters,docs:{...(k=r.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => <Menu>
      <MenuItem title="Menu item" label="New" />
    </Menu>,
  parameters: {
    chromatic: {
      pauseAnimationAtEnd: true
    }
  }
}`,...(w=(C=r.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};var T,O,P;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => <Menu>
      <MenuItem title="Opens on item hover">
        <Menu tabIndex={0} id="sub-menu">
          <MenuItem title="Sub menu item 1" onClick={() => alert("clicked on sub menu item 1")} />
          <MenuItem title="Sub menu item 2" onClick={() => alert("clicked on sub menu item 2")} />
          <MenuItem title="Sub menu item 3" onClick={() => alert("clicked on sub menu item 3")} />
        </Menu>
      </MenuItem>
      <MenuItem title="Opens on icon hover" splitMenuItem onClick={() => alert("clicked on menu item")}>
        <Menu tabIndex={0} id="sub-menu">
          <MenuItem title="Sub menu item 1" onClick={() => alert("clicked on sub menu item 1")} />
          <MenuItem title="Sub menu item 2" onClick={() => alert("clicked on sub menu item 2")} />
          <MenuItem title="Sub menu item 3" onClick={() => alert("clicked on sub menu item 3")} />
        </Menu>
      </MenuItem>
    </Menu>,
  name: "Sub menu"
}`,...(P=(O=a.parameters)==null?void 0:O.docs)==null?void 0:P.source}}};var A,E,F;s.parameters={...s.parameters,docs:{...(A=s.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => <div style={{
    width: 260,
    height: 160,
    overflow: "auto",
    border: "1px solid var(--ui-border-color)"
  }}>
      <Menu>
        <MenuItem title="Inline submenu — clipped by the scroll container">
          <Menu tabIndex={0} id="inline-sub-menu">
            <MenuItem title="Sub menu item 1" />
            <MenuItem title="Sub menu item 2" />
            <MenuItem title="Sub menu item 3" />
          </Menu>
        </MenuItem>
        <MenuItem title="Portaled submenu — escapes the scroll container" shouldPortalSubMenu>
          <Menu tabIndex={0} id="portaled-sub-menu">
            <MenuItem title="Sub menu item 1" />
            <MenuItem title="Sub menu item 2" />
            <MenuItem title="Sub menu item 3" />
          </Menu>
        </MenuItem>
      </Menu>
    </div>,
  name: "Portaled sub menu"
}`,...(F=(E=s.parameters)==null?void 0:E.docs)==null?void 0:F.source}}};var R,D,_;u.parameters={...u.parameters,docs:{...(R=u.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => <Menu>
      <MenuItem title="Change icon" aria-haspopup="dialog" onClick={() => alert("opens a dialog")} />
      <MenuItem title="Rename" />
    </Menu>,
  name: "Opens a dialog"
}`,...(_=(D=u.parameters)==null?void 0:D.docs)==null?void 0:_.source}}};var L,G,V;m.parameters={...m.parameters,docs:{...(L=m.parameters)==null?void 0:L.docs,source:{originalSource:`{
  render: () => <Menu>
      <MenuItem title="short text" />
      <MenuItem title="long text - bla bla bla bla bla bla bla bla bla bla bla" />
      <MenuItem title="long text with sub menu - bla bla bla bla bla bla bla bla bla bla bla">
        <Menu tabIndex={0} id="sub-menu">
          <MenuItem title="Sub menu item 1" />
          <MenuItem title="Sub menu item 2" />
          <MenuItem title="Sub menu item 3" />
        </Menu>
      </MenuItem>
    </Menu>
}`,...(V=(G=m.parameters)==null?void 0:G.docs)==null?void 0:V.source}}};var N,z,q;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <Menu>
      <MenuItem title="Menu item with tooltip" tooltipContent="I am tooltip" />
      <MenuItem title="Disabled menu item with tooltip" disabled={true} disableReason="I am a disabled tooltip" />
      <MenuItem title="I am a very very very very long text please hover me to get a tooltip" />
      <MenuItem title="Menu item with bottom tooltip" tooltipContent="I am tooltip" tooltipPosition="bottom" />
      <MenuItem title="Menu item with icon and tooltip" tooltipContent="Menu item with icon and tooltip" tooltipPosition="left" icon={Activity} type="svg" />
    </Menu>,
  name: "Tooltip",
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          Activity
        }
      }
    }
  }
}`,...(q=(z=c.parameters)==null?void 0:z.docs)==null?void 0:q.source}}};const Q=["Overview","States","Icons","Label","SubMenu","PortaledSubMenu","OpensDialog","Overflow","TooltipStory"],te=Object.freeze(Object.defineProperty({__proto__:null,Icons:l,Label:r,OpensDialog:u,Overflow:m,Overview:i,PortaledSubMenu:s,States:o,SubMenu:a,TooltipStory:c,__namedExportsOrder:Q,default:J},Symbol.toStringTag,{value:"Module"}));export{l as I,r as L,te as M,i as O,o as S,c as T,a,u as b,m as c};
