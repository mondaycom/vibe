import{j as e}from"./jsx-runtime-lwGtIXvq.js";import{G as a,a as n,W as p}from"./Workspace-BRy0vdK8.js";import{I as U,n as l}from"./index-CFtic7DO.js";import{c as R}from"./createStoryMetaSettingsDecorator-CY2iDGXb.js";import{a as t,B as r}from"./BreadcrumbItem-BT3jy5Xc.js";import{F as P}from"./Flex-BhX7PTxd.js";import{A as q}from"./Avatar-COGybmkf.js";import{T as D}from"./Text-DlV9AIoK.js";import{B as z,a as B}from"./BreadcrumbMenuItem-yyJE7UtE.js";const b=""+new URL("person3-D84NPWTh.png",import.meta.url).href,A="_list_1rdx3_1",g={list:A},I=R({component:t}),V={title:"Components/BreadcrumbsBar/BreadcrumbsBar",component:t,argTypes:{...I.argTypes,children:{description:"Breadcrumb item, each containing text and an optional icon, or a BreadcrumbMenu",control:"object",table:{type:{summary:"(BreadcrumbItemProps | BreadcrumbMenuProps)[]",detail:`{
            text: string;
            icon?: React.ReactNode;
            children?: BreadcrumbMenuItemProps[];
          }[]`},defaultValue:{summary:'[ { text: "Workspace", icon: <IconName /> } ]'}}}},decorators:I.decorators,parameters:{docs:{transformSource:s=>s.replace(/icon:\s*function[^{]+\{[^}]+\}/g,"icon: <Icon />"),liveEdit:{scope:{Board:n,Group:a,Item:U}}}}},o={render:s=>e.jsx(t,{...s,children:s.children&&s.children.map(x=>e.jsx(r,{text:x.text,icon:x.icon},x.text))}),args:{children:[{text:"Workspace",icon:p},{text:"Folder",icon:l},{text:"Board",icon:n},{text:"Group",icon:a}]},parameters:{docs:{liveEdit:{isEnabled:!1}}}},c={render:()=>e.jsxs(t,{type:"indication",children:[e.jsx(r,{text:"Workspace",isCurrent:!0}),e.jsx(r,{text:"Folder"}),e.jsx(r,{text:"Board"}),e.jsx(r,{text:"Group"})]}),name:"Text only"},i={render:()=>e.jsxs(t,{type:"navigation",children:[e.jsx(r,{text:"Workspace",icon:p,isCurrent:!0}),e.jsx(r,{text:"Folder",icon:l}),e.jsx(r,{text:"Board",icon:n}),e.jsx(r,{text:"Group",icon:a})]}),parameters:{docs:{liveEdit:{scope:{Workspace:p,Folder:l}}}},name:"With icons"},m={render:()=>e.jsxs(P,{gap:"small",children:[e.jsx(q,{size:"medium",src:b,type:"img"}),e.jsxs("div",{className:g.list,children:[e.jsx(D,{type:"text1",weight:"medium",children:"Rotem Dekel"}),e.jsxs(t,{type:"navigation",children:[e.jsx(r,{text:"User research",icon:n}),e.jsx(r,{text:"Video sessions",icon:a})]})]})]}),parameters:{docs:{liveEdit:{scope:{styles:g,person3:b}}}},name:"Navigatable breadcrumbs"},d={render:()=>e.jsxs(P,{direction:"column",gap:"medium",align:"start",children:[e.jsxs(t,{type:"navigation","aria-label":"Search results breadcrumb",children:[e.jsx(r,{text:"Workspace",icon:p}),e.jsx(r,{text:"Board",icon:n,isCurrent:!0})]}),e.jsxs(t,{type:"navigation","aria-label":"Header breadcrumb",children:[e.jsx(r,{text:"Folder",icon:l}),e.jsx(r,{text:"Group",icon:a,isCurrent:!0})]})]}),parameters:{docs:{liveEdit:{scope:{Workspace:p,Folder:l}}}},name:"Uniquely named breadcrumbs"},u={render:()=>e.jsxs(t,{type:"navigation",children:[e.jsx(r,{text:"Board",icon:n}),e.jsx(r,{text:"Group",icon:a}),e.jsxs(z,{children:[e.jsx(B,{title:"Item 1",onClick:()=>alert("Item 1 clicked")}),e.jsx(B,{title:"Item 2",link:"https://www.monday.com"}),e.jsx(B,{title:"Item 3",link:"https://www.monday.com"})]}),e.jsx(r,{text:"My Item",icon:U,isCurrent:!0})]})};var y,h,j;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: (args: BreadcrumbBarProps) => <BreadcrumbsBar {...args}>
      {args.children && (args.children as BreadcrumbItemProps[]).map(item => <BreadcrumbItem key={item.text} text={item.text} icon={item.icon} />)}
    </BreadcrumbsBar>,
  args: {
    children: [{
      text: "Workspace",
      icon: Workspace
    }, {
      text: "Folder",
      icon: Folder
    }, {
      text: "Board",
      icon: Board
    }, {
      text: "Group",
      icon: Group
    }]
  },
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
}`,...(j=(h=o.parameters)==null?void 0:h.docs)==null?void 0:j.source}}};var v,k,W;c.parameters={...c.parameters,docs:{...(v=c.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => <BreadcrumbsBar type="indication">
      <BreadcrumbItem text="Workspace" isCurrent />
      <BreadcrumbItem text="Folder" />
      <BreadcrumbItem text="Board" />
      <BreadcrumbItem text="Group" />
    </BreadcrumbsBar>,
  name: "Text only"
}`,...(W=(k=c.parameters)==null?void 0:k.docs)==null?void 0:W.source}}};var F,f,w;i.parameters={...i.parameters,docs:{...(F=i.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <BreadcrumbsBar type="navigation">
      <BreadcrumbItem text="Workspace" icon={Workspace} isCurrent />
      <BreadcrumbItem text="Folder" icon={Folder} />
      <BreadcrumbItem text="Board" icon={Board} />
      <BreadcrumbItem text="Group" icon={Group} />
    </BreadcrumbsBar>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          Workspace,
          Folder
        }
      }
    }
  },
  name: "With icons"
}`,...(w=(f=i.parameters)==null?void 0:f.docs)==null?void 0:w.source}}};var G,M,S;m.parameters={...m.parameters,docs:{...(G=m.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => <Flex gap="small">
      <Avatar size="medium" src={person3} type="img" />
      <div className={styles.list}>
        <Text type="text1" weight="medium">
          Rotem Dekel
        </Text>
        <BreadcrumbsBar type="navigation">
          <BreadcrumbItem text="User research" icon={Board} />
          <BreadcrumbItem text="Video sessions" icon={Group} />
        </BreadcrumbsBar>
      </div>
    </Flex>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          styles,
          person3
        }
      }
    }
  },
  name: "Navigatable breadcrumbs"
}`,...(S=(M=m.parameters)==null?void 0:M.docs)==null?void 0:S.source}}};var C,E,T;d.parameters={...d.parameters,docs:{...(C=d.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <Flex direction="column" gap="medium" align="start">
      <BreadcrumbsBar type="navigation" aria-label="Search results breadcrumb">
        <BreadcrumbItem text="Workspace" icon={Workspace} />
        <BreadcrumbItem text="Board" icon={Board} isCurrent />
      </BreadcrumbsBar>
      <BreadcrumbsBar type="navigation" aria-label="Header breadcrumb">
        <BreadcrumbItem text="Folder" icon={Folder} />
        <BreadcrumbItem text="Group" icon={Group} isCurrent />
      </BreadcrumbsBar>
    </Flex>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          Workspace,
          Folder
        }
      }
    }
  },
  name: "Uniquely named breadcrumbs"
}`,...(T=(E=d.parameters)==null?void 0:E.docs)==null?void 0:T.source}}};var N,_,O;u.parameters={...u.parameters,docs:{...(N=u.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => <BreadcrumbsBar type="navigation">
      <BreadcrumbItem text="Board" icon={Board} />
      <BreadcrumbItem text="Group" icon={Group} />
      <BreadcrumbMenu>
        <BreadcrumbMenuItem title="Item 1" onClick={() => alert("Item 1 clicked")} />
        <BreadcrumbMenuItem title="Item 2" link="https://www.monday.com" />
        <BreadcrumbMenuItem title="Item 3" link="https://www.monday.com" />
      </BreadcrumbMenu>
      <BreadcrumbItem text="My Item" icon={Item} isCurrent />
    </BreadcrumbsBar>
}`,...(O=(_=u.parameters)==null?void 0:_.docs)==null?void 0:O.source}}};const H=["Overview","TextOnly","WithIcons","NavigatableBreadcrumbs","UniquelyNamedBreadcrumbs","WithBreadcrumbMenu"],re=Object.freeze(Object.defineProperty({__proto__:null,NavigatableBreadcrumbs:m,Overview:o,TextOnly:c,UniquelyNamedBreadcrumbs:d,WithBreadcrumbMenu:u,WithIcons:i,__namedExportsOrder:H,default:V},Symbol.toStringTag,{value:"Module"}));export{re as B,m as N,o as O,c as T,d as U,i as W,u as a,b as p,g as s};
