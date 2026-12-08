// Layout grouping is deterministic and does not mutate source IDs or annotation anchors.
export function groupRelations(relations,nodes,layout){if(layout!=='grouped')return [{id:'all',label:'',relations}];const groups=new Map();for(const r of relations){const section=nodes.get(r.from[0])?.section||'其他';if(!groups.has(section))groups.set(section,[]);groups.get(section).push(r)}return [...groups].map(([id,items])=>({id,label:`Section ${id}`,relations:items}));}
export function needsGate(r){return r.type==='联合'||(r.from.length>1&&!['辨析','反例','生产线'].includes(r.type));}
