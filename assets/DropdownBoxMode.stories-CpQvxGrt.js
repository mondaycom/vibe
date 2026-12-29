import{j as e}from"./jsx-runtime-lwGtIXvq.js";import{r as n}from"./index-CTZeEbLr.js";import{c as J}from"./createStoryMetaSettingsDecorator-DqOhFXKF.js";import{p as c}from"./person1-D9Wcho68.js";import{p as u}from"./person2-D4QHDNDB.js";import{p as m}from"./person3-BX6ktRh1.js";import{p as v}from"./person4-BP0PoOnj.js";import{E as W}from"./Settings-DHIMnErx.js";import{T as b,S as _,M as z}from"./index-C-TDdof0.js";import{D as a}from"./Dropdown-PPVi0e5M.js";import{D as H}from"./DialogContentContainer-Cd0bxkI1.js";import{B as G}from"./Button-C9iaQ9WV.js";import{F as p}from"./Flex-BhX7PTxd.js";import{T as x}from"./Text-C5Ms2lk8.js";const h=J({component:a,actionPropsArray:["onMenuOpen","onMenuClose","onFocus","onBlur","onChange","openMenuOnFocus","onOptionRemove","onOptionSelect","onClear","onInputChange","onKeyDown"]}),N={title:"Components/Dropdown/Dropdown box mode",component:a,argTypes:h.argTypes,decorators:h.decorators},R=l=>{const I=n.useMemo(()=>[{value:1,label:"Label"},{value:2,label:"Label"},{value:3,label:"Label"},{value:4,label:"Label"},{value:5,label:"Label"}],[]);return e.jsx("div",{style:{width:"300px"},children:e.jsx(a,{id:"box-mode-overview","aria-label":"Box mode overview",options:I,label:"Label",placeholder:"Placeholder text here",helperText:"Helper text",searchable:!0,boxMode:!0,clearAriaLabel:"Clear"})})},o={render:R.bind({}),args:{id:"overview-dropdown","aria-label":"Overview dropdown",placeholder:"Placeholder text here",clearAriaLabel:"Clear"},parameters:{docs:{liveEdit:{isEnabled:!1}}}},t={render:()=>{const l=n.useMemo(()=>[{value:1,label:"Label"},{value:2,label:"Label"},{value:3,label:"Label"},{value:4,label:"Label"},{value:5,label:"Label"},{value:6,label:"Label"}],[]);return e.jsx("div",{style:{width:"300px"},children:e.jsx(a,{id:"box-mode-default-state","aria-label":"Box mode default state",options:l,label:"Label",placeholder:"Placeholder text",helperText:"Helper text",searchable:!0,boxMode:!0,clearAriaLabel:"Clear"})})}},r={render:()=>{const l=n.useMemo(()=>[{value:1,label:"Label"},{value:2,label:"Label"},{value:3,label:"Label"},{value:4,label:"Label"},{value:5,label:"Label"},{value:6,label:"Label"}],[]);return e.jsx("div",{style:{width:"300px"},children:e.jsxs(H,{children:[e.jsx(a,{id:"box-mode-dialog","aria-label":"Box mode inside dialog",options:l,placeholder:"Placeholder text",searchable:!0,boxMode:!0,clearAriaLabel:"Clear"}),e.jsx(G,{style:{width:"100%"},kind:"secondary",size:"small",children:"Edit"})]})})}},i={render:()=>{const l=n.useMemo(()=>[{value:1,label:"Label"},{value:2,label:"Label"},{value:3,label:"Label"},{value:4,label:"Label"},{value:5,label:"Label"}],[]);return e.jsxs(p,{gap:"large",align:"start",wrap:!0,children:[e.jsxs(p,{direction:"column",gap:"medium",children:[e.jsx(x,{type:"text1",weight:"bold",children:"Single line with hidden options"}),e.jsx("div",{style:{width:"300px"},children:e.jsx(a,{id:"box-mode-multi-single-line","aria-label":"Box mode multi select single line",options:l,placeholder:"Placeholder text",searchable:!0,multi:!0,boxMode:!0,clearAriaLabel:"Clear"})})]}),e.jsxs(p,{direction:"column",gap:"medium",children:[e.jsx(x,{type:"text1",weight:"bold",children:"Multiple lines"}),e.jsx("div",{style:{width:"300px"},children:e.jsx(a,{id:"box-mode-multi-multiline","aria-label":"Box mode multi select multiple lines",options:l,placeholder:"Placeholder text",searchable:!0,multi:!0,multiline:!0,boxMode:!0,clearAriaLabel:"Clear"})})]})]})}},s={render:()=>{const l=n.useMemo(()=>[{value:"email",label:"Email",startElement:{type:"icon",value:W}},{value:"send",label:"Send",startElement:{type:"icon",value:_}},{value:"mobile",label:"Mobile",startElement:{type:"icon",value:z}},{value:"notification",label:"Send notification"}],[]);return e.jsx("div",{style:{width:"300px"},children:e.jsx(a,{id:"box-mode-with-icons","aria-label":"Box mode with icons",options:l,label:"Notify via",placeholder:"You can choose multiple options",searchable:!0,multi:!0,boxMode:!0,clearAriaLabel:"Clear"})})}},d={render:()=>{const l=n.useMemo(()=>[{label:"Suggested people",options:[{value:"Matt",label:"Matt Gaman",startElement:{type:"avatar",value:c}},{value:"Jennifer",label:"Jennifer Lawrence",startElement:{type:"avatar",value:u}},{value:"Emma",label:"Emma Stone",startElement:{type:"avatar",value:m}},{value:"Johnny",label:"Johnny Depp",startElement:{type:"avatar",value:v}}]},{label:"Teams",options:[{value:"Design",label:"Design",startElement:{type:"icon",value:b,"aria-label":"Team"}},{value:"Marketing",label:"Marketing",startElement:{type:"icon",value:b,"aria-label":"Team"}}]}],[]);return e.jsx(p,{gap:"large",align:"start",wrap:!0,children:e.jsx("div",{style:{width:"350px"},children:e.jsx(a,{id:"box-mode-people-picker","aria-label":"Box mode people picker",options:l,label:"Person",placeholder:"Search for people",searchable:!0,boxMode:!0,multi:!0,clearAriaLabel:"Clear"})})})},parameters:{docs:{liveEdit:{scope:{person1:c,person2:u,person3:m,person4:v,Team:b}}}}};var g,L,w;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: dropdownTemplate.bind({}),
  args: {
    id: "overview-dropdown",
    "aria-label": "Overview dropdown",
    placeholder: "Placeholder text here",
    clearAriaLabel: "Clear"
  },
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
}`,...(w=(L=o.parameters)==null?void 0:L.docs)==null?void 0:w.source}}};var y,M,E;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => {
    const options = useMemo(() => [{
      value: 1,
      label: "Label"
    }, {
      value: 2,
      label: "Label"
    }, {
      value: 3,
      label: "Label"
    }, {
      value: 4,
      label: "Label"
    }, {
      value: 5,
      label: "Label"
    }, {
      value: 6,
      label: "Label"
    }], []);
    return <div style={{
      width: "300px"
    }}>
        <Dropdown id="box-mode-default-state" aria-label="Box mode default state" options={options} label="Label" placeholder="Placeholder text" helperText="Helper text" searchable boxMode clearAriaLabel="Clear" />
      </div>;
  }
}`,...(E=(M=t.parameters)==null?void 0:M.docs)==null?void 0:E.source}}};var f,S,D;r.parameters={...r.parameters,docs:{...(f=r.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: () => {
    const options = useMemo(() => [{
      value: 1,
      label: "Label"
    }, {
      value: 2,
      label: "Label"
    }, {
      value: 3,
      label: "Label"
    }, {
      value: 4,
      label: "Label"
    }, {
      value: 5,
      label: "Label"
    }, {
      value: 6,
      label: "Label"
    }], []);
    return <div style={{
      width: "300px"
    }}>
        <DialogContentContainer>
          <Dropdown id="box-mode-dialog" aria-label="Box mode inside dialog" options={options} placeholder="Placeholder text" searchable boxMode clearAriaLabel="Clear" />
          <Button style={{
          width: "100%"
        }} kind="secondary" size="small">
            Edit
          </Button>
        </DialogContentContainer>
      </div>;
  }
}`,...(D=(S=r.parameters)==null?void 0:S.docs)==null?void 0:D.source}}};var j,C,T;i.parameters={...i.parameters,docs:{...(j=i.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => {
    const options = useMemo(() => [{
      value: 1,
      label: "Label"
    }, {
      value: 2,
      label: "Label"
    }, {
      value: 3,
      label: "Label"
    }, {
      value: 4,
      label: "Label"
    }, {
      value: 5,
      label: "Label"
    }], []);
    return <Flex gap="large" align="start" wrap>
        <Flex direction="column" gap="medium">
          <Text type="text1" weight="bold">
            Single line with hidden options
          </Text>
          <div style={{
          width: "300px"
        }}>
            <Dropdown id="box-mode-multi-single-line" aria-label="Box mode multi select single line" options={options} placeholder="Placeholder text" searchable multi boxMode clearAriaLabel="Clear" />
          </div>
        </Flex>

        <Flex direction="column" gap="medium">
          <Text type="text1" weight="bold">
            Multiple lines
          </Text>
          <div style={{
          width: "300px"
        }}>
            <Dropdown id="box-mode-multi-multiline" aria-label="Box mode multi select multiple lines" options={options} placeholder="Placeholder text" searchable multi multiline boxMode clearAriaLabel="Clear" />
          </div>
        </Flex>
      </Flex>;
  }
}`,...(T=(C=i.parameters)==null?void 0:C.docs)==null?void 0:T.source}}};var P,B,A;s.parameters={...s.parameters,docs:{...(P=s.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => {
    const optionsWithIcons: any = useMemo(() => [{
      value: "email",
      label: "Email",
      startElement: {
        type: "icon",
        value: Email
      }
    }, {
      value: "send",
      label: "Send",
      startElement: {
        type: "icon",
        value: Send
      }
    }, {
      value: "mobile",
      label: "Mobile",
      startElement: {
        type: "icon",
        value: Mobile
      }
    }, {
      value: "notification",
      label: "Send notification"
    }], []);
    return <div style={{
      width: "300px"
    }}>
        <Dropdown id="box-mode-with-icons" aria-label="Box mode with icons" options={optionsWithIcons} label="Notify via" placeholder="You can choose multiple options" searchable multi boxMode clearAriaLabel="Clear" />
      </div>;
  }
}`,...(A=(B=s.parameters)==null?void 0:B.docs)==null?void 0:A.source}}};var O,k,F;d.parameters={...d.parameters,docs:{...(O=d.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => {
    const peopleOptions: any = useMemo(() => [{
      label: "Suggested people",
      options: [{
        value: "Matt",
        label: "Matt Gaman",
        startElement: {
          type: "avatar",
          value: person1
        }
      }, {
        value: "Jennifer",
        label: "Jennifer Lawrence",
        startElement: {
          type: "avatar",
          value: person2
        }
      }, {
        value: "Emma",
        label: "Emma Stone",
        startElement: {
          type: "avatar",
          value: person3
        }
      }, {
        value: "Johnny",
        label: "Johnny Depp",
        startElement: {
          type: "avatar",
          value: person4
        }
      }]
    }, {
      label: "Teams",
      options: [{
        value: "Design",
        label: "Design",
        startElement: {
          type: "icon",
          value: Team,
          "aria-label": "Team"
        }
      }, {
        value: "Marketing",
        label: "Marketing",
        startElement: {
          type: "icon",
          value: Team,
          "aria-label": "Team"
        }
      }]
    }], []);
    return <Flex gap="large" align="start" wrap>
        <div style={{
        width: "350px"
      }}>
          <Dropdown id="box-mode-people-picker" aria-label="Box mode people picker" options={peopleOptions} label="Person" placeholder="Search for people" searchable boxMode multi clearAriaLabel="Clear" />
        </div>
      </Flex>;
  },
  parameters: {
    docs: {
      liveEdit: {
        scope: {
          person1,
          person2,
          person3,
          person4,
          Team
        }
      }
    }
  }
}`,...(F=(k=d.parameters)==null?void 0:k.docs)==null?void 0:F.source}}};const Y=["Overview","DefaultState","InsideADialog","MultiSelect","WithIcons","PeoplePicker"],re=Object.freeze(Object.defineProperty({__proto__:null,DefaultState:t,InsideADialog:r,MultiSelect:i,Overview:o,PeoplePicker:d,WithIcons:s,__namedExportsOrder:Y,default:N},Symbol.toStringTag,{value:"Module"}));export{re as D,r as I,i as M,o as O,d as P,s as W,t as a};
