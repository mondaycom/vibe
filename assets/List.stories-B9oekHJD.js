import{j as t}from"./jsx-runtime-lwGtIXvq.js";import{a as n}from"./Workspace-BRy0vdK8.js";import{c as I,d as x}from"./index-CFtic7DO.js";import{r as P}from"./index-CTZeEbLr.js";import{c as R}from"./createStoryMetaSettingsDecorator-CY2iDGXb.js";import{p as g}from"./person1-D9Wcho68.js";import{p as j}from"./person2-D4QHDNDB.js";import{p as u}from"./person3-BX6ktRh1.js";import{L,a as s}from"./ListItemIcon-mSBca9Zg.js";import{L as i}from"./ListItem-BlPh3DPX.js";import{L as e,a as d}from"./List-Bgdg3Cyd.js";import{p as h}from"./story-description-B8U8K6Zm.js";import{F as U}from"./Flex-BhX7PTxd.js";import{D as v}from"./DialogContentContainer-XM8DRDr3.js";const b=R({component:e}),G={title:"Components/List/List",component:e,subcomponents:{ListItem:i,ListItemIcon:s,ListItemAvatar:L},argTypes:b.argTypes,decorators:b.decorators},q=N=>{const p=P.useCallback(()=>alert("On click!"),[]);return t.jsxs(e,{...N,children:[t.jsx(i,{onClick:p,children:"Board Power up"}),t.jsx(i,{onClick:p,children:"Team Power up"}),t.jsx(i,{onClick:p,children:"Essentials"})]})},r={render:q.bind({}),name:"Overview",args:{},parameters:{docs:{liveEdit:{isEnabled:!1}}}},o={render:()=>t.jsxs(e,{children:[t.jsx(d,{children:"First category"}),t.jsx(i,{children:"List item 1"}),t.jsx(i,{children:"List item 2"}),t.jsx(d,{children:"Second category"}),t.jsx(i,{children:"List item 3"}),t.jsx(i,{children:"List item 4"})]})},a={render:()=>t.jsxs(e,{children:[t.jsxs(i,{id:"list-1",children:[t.jsx(s,{icon:n}),"List item 1"]}),t.jsxs(i,{id:"list-2",children:[t.jsx(s,{icon:x}),"List item 2"]}),t.jsxs(i,{id:"list-3",children:[t.jsx(s,{icon:I}),"List item 3"]})]}),parameters:{docs:{liveEdit:{scope:{Board:n,Team:x,ThumbsUp:I}}}}},m={render:()=>t.jsxs(e,{children:[t.jsxs(i,{id:"list-1",children:[t.jsx(L,{src:g}),"List item 1"]}),t.jsxs(i,{id:"list-2",children:[t.jsx(L,{src:j}),"List item 2"]}),t.jsxs(i,{id:"list-3",children:[t.jsx(L,{src:u}),"List item 3"]})]}),parameters:{docs:{liveEdit:{scope:{person1:g,person2:j,person3:u}}}}},c={render:()=>t.jsxs(e,{component:"nav",role:"navigation","aria-label":"Boards",children:[t.jsxs(i,{component:"a",role:"link","aria-label":"Marketing board",children:[t.jsx(s,{icon:n}),"Marketing"]}),t.jsxs(i,{component:"a",role:"link","aria-label":"Design board",children:[t.jsx(s,{icon:n}),"Design"]}),t.jsxs(i,{component:"a",role:"link","aria-label":"Engineering board",children:[t.jsx(s,{icon:n}),"Engineering"]})]}),name:"Navigation list of links",parameters:{docs:{description:{story:'Give each row `role="link"` and `component="a"` to build a navigation list whose rows are links. Link items take part in the roving tabindex and keep their own `component`, and each item takes an `aria-label` so it has an accessible name even though its content is an icon plus text.'},liveEdit:{scope:{Board:n}}}}},l={render:()=>t.jsxs(U,{align:"start",gap:"large",style:{width:"100%"},direction:"column",children:[t.jsx(h,{description:"Regular",children:t.jsx(v,{style:{height:"162px",width:"200px"},children:t.jsxs(e,{renderOnlyVisibleItems:!0,style:{height:"100%",width:"100%"},children:[t.jsx(i,{children:"List item 1"}),t.jsx(i,{children:"List item 2"}),t.jsx(i,{children:"List item 3"}),t.jsx(i,{children:"List item 4"}),t.jsx(i,{children:"List item 5"}),t.jsx(i,{children:"List item 6"}),t.jsx(i,{children:"List item 7"}),t.jsx(i,{children:"List item 8"}),t.jsx(i,{children:"List item 9"}),t.jsx(i,{children:"List item 10"}),t.jsx(i,{children:"List item 11"}),t.jsx(i,{children:"List item 12"})]})})}),t.jsx(h,{description:"With categories",children:t.jsx(v,{style:{height:"159px",width:"200px"},children:t.jsxs(e,{renderOnlyVisibleItems:!0,style:{height:"100%",width:"100%"},children:[t.jsx(d,{children:"First category"}),t.jsx(i,{children:"List item 1"}),t.jsx(i,{children:"List item 2"}),t.jsx(d,{children:"Second category"}),t.jsx(i,{children:"List item 3"}),t.jsx(i,{children:"List item 4"}),t.jsx(i,{children:"List item 5"}),t.jsx(i,{children:"List item 6"}),t.jsx(i,{children:"List item 7"}),t.jsx(i,{children:"List item 8"}),t.jsx(i,{children:"List item 9"}),t.jsx(i,{children:"List item 10"}),t.jsx(i,{children:"List item 11"}),t.jsx(i,{children:"List item 12"})]})})})]}),parameters:{docs:{liveEdit:{scope:{StoryDescription:h}}}}};var y,k,w;r.parameters={...r.parameters,docs:{...(y=r.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: listTemplate.bind({}),
  name: "Overview",
  args: {},
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
}`,...(w=(k=r.parameters)==null?void 0:k.docs)==null?void 0:w.source}}};var f,S,T;o.parameters={...o.parameters,docs:{...(f=o.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => <List>
      <ListTitle>First category</ListTitle>
      <ListItem>List item 1</ListItem>
      <ListItem>List item 2</ListItem>
      <ListTitle>Second category</ListTitle>
      <ListItem>List item 3</ListItem>
      <ListItem>List item 4</ListItem>
    </List>
}`,...(T=(S=o.parameters)==null?void 0:S.docs)==null?void 0:T.source}}};var E,D,O;a.parameters={...a.parameters,docs:{...(E=a.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: () => <List>
      <ListItem id="list-1">
        <ListItemIcon icon={Board} />
        List item 1
      </ListItem>
      <ListItem id="list-2">
        <ListItemIcon icon={Team} />
        List item 2
      </ListItem>
      <ListItem id="list-3">
        <ListItemIcon icon={ThumbsUp} />
        List item 3
      </ListItem>
    </List>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          Board,
          Team,
          ThumbsUp
        }
      }
    }
  }
}`,...(O=(D=a.parameters)==null?void 0:D.docs)==null?void 0:O.source}}};var C,B,W;m.parameters={...m.parameters,docs:{...(C=m.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => <List>
      <ListItem id="list-1">
        <ListItemAvatar src={person1} />
        List item 1
      </ListItem>
      <ListItem id="list-2">
        <ListItemAvatar src={person2} />
        List item 2
      </ListItem>
      <ListItem id="list-3">
        <ListItemAvatar src={person3} />
        List item 3
      </ListItem>
    </List>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          person1,
          person2,
          person3
        }
      }
    }
  }
}`,...(W=(B=m.parameters)==null?void 0:B.docs)==null?void 0:W.source}}};var F,_,A;c.parameters={...c.parameters,docs:{...(F=c.parameters)==null?void 0:F.docs,source:{originalSource:`{
  render: () => <List component="nav" role="navigation" aria-label="Boards">
      <ListItem component="a" role="link" aria-label="Marketing board">
        <ListItemIcon icon={Board} />
        Marketing
      </ListItem>
      <ListItem component="a" role="link" aria-label="Design board">
        <ListItemIcon icon={Board} />
        Design
      </ListItem>
      <ListItem component="a" role="link" aria-label="Engineering board">
        <ListItemIcon icon={Board} />
        Engineering
      </ListItem>
    </List>,
  name: "Navigation list of links",
  parameters: {
    docs: {
      description: {
        story: 'Give each row \`role="link"\` and \`component="a"\` to build a navigation list whose rows are links. Link items take part in the roving tabindex and keep their own \`component\`, and each item takes an \`aria-label\` so it has an accessible name even though its content is an icon plus text.'
      },
      liveEdit: {
        scope: {
          Board
        }
      }
    }
  }
}`,...(A=(_=c.parameters)==null?void 0:_.docs)==null?void 0:A.source}}};var M,V,z;l.parameters={...l.parameters,docs:{...(M=l.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => <Flex align="start" gap="large" style={{
    width: "100%"
  }} direction="column">
      <StoryDescription description="Regular">
        <DialogContentContainer style={{
        height: "162px",
        width: "200px"
      }}>
          <List renderOnlyVisibleItems style={{
          height: "100%",
          width: "100%"
        }}>
            <ListItem>List item 1</ListItem>
            <ListItem>List item 2</ListItem>
            <ListItem>List item 3</ListItem>
            <ListItem>List item 4</ListItem>
            <ListItem>List item 5</ListItem>
            <ListItem>List item 6</ListItem>
            <ListItem>List item 7</ListItem>
            <ListItem>List item 8</ListItem>
            <ListItem>List item 9</ListItem>
            <ListItem>List item 10</ListItem>
            <ListItem>List item 11</ListItem>
            <ListItem>List item 12</ListItem>
          </List>
        </DialogContentContainer>
      </StoryDescription>
      <StoryDescription description="With categories">
        <DialogContentContainer style={{
        height: "159px",
        width: "200px"
      }}>
          <List renderOnlyVisibleItems style={{
          height: "100%",
          width: "100%"
        }}>
            <ListTitle>First category</ListTitle>
            <ListItem>List item 1</ListItem>
            <ListItem>List item 2</ListItem>
            <ListTitle>Second category</ListTitle>
            <ListItem>List item 3</ListItem>
            <ListItem>List item 4</ListItem>
            <ListItem>List item 5</ListItem>
            <ListItem>List item 6</ListItem>
            <ListItem>List item 7</ListItem>
            <ListItem>List item 8</ListItem>
            <ListItem>List item 9</ListItem>
            <ListItem>List item 10</ListItem>
            <ListItem>List item 11</ListItem>
            <ListItem>List item 12</ListItem>
          </List>
        </DialogContentContainer>
      </StoryDescription>
    </Flex>,
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          StoryDescription
        }
      }
    }
  }
}`,...(z=(V=l.parameters)==null?void 0:V.docs)==null?void 0:z.source}}};const H=["Overview","ListWithCategories","ListWithIcons","ListWithAvatars","NavigationListOfLinks","ListWithVirtualizationOptimization"],at=Object.freeze(Object.defineProperty({__proto__:null,ListWithAvatars:m,ListWithCategories:o,ListWithIcons:a,ListWithVirtualizationOptimization:l,NavigationListOfLinks:c,Overview:r,__namedExportsOrder:H,default:G},Symbol.toStringTag,{value:"Module"}));export{at as L,r as O,o as a,a as b,m as c,l as d};
