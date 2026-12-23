import{j as e}from"./jsx-runtime-lwGtIXvq.js";import{c as v}from"./createStoryMetaSettingsDecorator-CY2iDGXb.js";import{D as r}from"./DialogContentContainer-Cd0bxkI1.js";import{r as j}from"./createComponentTemplate-B08h-OOW.js";import{B as t}from"./Box-DlN4FTzW.js";import{H as D}from"./Heading-CVCk-oxp.js";import{T as f}from"./Text-DlV9AIoK.js";const d=v({component:r,ignoreControlsPropNamesArray:["children"]}),S=j(r),w={title:"Components/DialogContentContainer",component:r,argTypes:d.argTypes,decorators:d.decorators},n={render:S.bind({}),name:"Overview",args:{children:e.jsx(t,{margin:"medium",padding:"medium"})},parameters:{docs:{liveEdit:{isEnabled:!1}}}},o={render:()=>e.jsx(r,{type:"popover",children:e.jsx(t,{margin:"medium",padding:"medium"})})},a={render:()=>e.jsx(r,{type:"modal",children:e.jsx(t,{margin:"medium",padding:"medium"})})},i={render:()=>e.jsx(r,{type:"modal","aria-labelledby":"dialog-title","aria-describedby":"dialog-description",children:e.jsxs(t,{margin:"medium",padding:"medium",children:[e.jsx(D,{id:"dialog-title",type:"h3",children:"Share this board"}),e.jsx(f,{id:"dialog-description",children:"Anyone with the link will be able to view this board."})]})})};var s,m,l;n.parameters={...n.parameters,docs:{...(s=n.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: dialogContentContainerTemplate.bind({}),
  name: "Overview",
  args: {
    children: <Box margin="medium" padding="medium" />
  },
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
}`,...(l=(m=n.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var p,c,g;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <DialogContentContainer type="popover">
      <Box margin="medium" padding="medium" />
    </DialogContentContainer>
}`,...(g=(c=o.parameters)==null?void 0:c.docs)==null?void 0:g.source}}};var u,C,b;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => <DialogContentContainer type="modal">
      <Box margin="medium" padding="medium" />
    </DialogContentContainer>
}`,...(b=(C=a.parameters)==null?void 0:C.docs)==null?void 0:b.source}}};var h,x,y;i.parameters={...i.parameters,docs:{...(h=i.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => <DialogContentContainer type="modal" aria-labelledby="dialog-title" aria-describedby="dialog-description">
      <Box margin="medium" padding="medium">
        <Heading id="dialog-title" type="h3">
          Share this board
        </Heading>
        <Text id="dialog-description">Anyone with the link will be able to view this board.</Text>
      </Box>
    </DialogContentContainer>
}`,...(y=(x=i.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};const T=["Overview","Popover","Modal","WithAccessibleName"],H=Object.freeze(Object.defineProperty({__proto__:null,Modal:a,Overview:n,Popover:o,WithAccessibleName:i,__namedExportsOrder:T,default:w},Symbol.toStringTag,{value:"Module"}));export{H as D,a as M,n as O,o as P,i as W};
