import{D as m,r as v,y as u}from"./index-r_KtyTXM.js";const T=[{id:"1",title:"关于春节期间物业服务安排的通知",content:`尊敬的业主朋友们：

新春佳节即将来临，为确保广大业主度过一个平安、祥和、欢乐的节日，现将春节期间物业服务安排通知如下：

一、物业服务中心24小时值班电话：400-888-8888
二、2月9日（除夕）至2月17日（初八）期间，日常维修服务正常开展。
三、请各位业主在节前检查水电燃气安全，外出时关好门窗及水电气阀门。

祝大家新春快乐，阖家幸福！

温馨家园物业服务中心
2024年1月20日`,type:"notice",publishDate:"2024-01-20",author:"物业管理处",isTop:!0,status:"published"},{id:"2",title:"小区电梯年度维保通知",content:`尊敬的业主：

为保障电梯安全运行，我司将于1月25日至1月26日对小区所有电梯进行年度维护保养。

维保时间：每日上午8:00-12:00，下午14:00-18:00
影响范围：各楼栋电梯将分批停运

请业主朋友们提前安排好出行，给您带来的不便敬请谅解！

温馨家园物业服务中心`,type:"maintenance",publishDate:"2024-01-18",author:"工程运维部",isTop:!1,status:"published"},{id:"3",title:"社区新春联欢会活动招募",content:`亲爱的邻居们：

为迎接新春佳节，增进邻里情谊，社区将举办"温馨家园·新春联欢会"活动！

活动时间：2024年2月3日（周六）下午14:00
活动地点：小区中心广场
活动内容：文艺表演、趣味游戏、春联书写、抽奖活动

现面向全体业主招募节目表演者和志愿者，有意向的邻居请于1月30日前到物业服务中心报名。

期待您的参与！`,type:"activity",publishDate:"2024-01-15",author:"社区活动中心",isTop:!0,status:"published"},{id:"4",title:"冬季防冻温馨提示",content:`尊敬的业主：

近期气温骤降，请各位业主注意做好以下防冻措施：

1. 关闭阳台、厨房、卫生间等窗户，防止水管冻裂
2. 夜间可适当打开水龙头滴水，保持水流动
3. 太阳能热水器请提前排空积水
4. 车辆停放在室外的业主，请做好车辆防冻措施

如遇水管冻裂等紧急情况，请及时拨打服务热线：400-888-8888`,type:"emergency",publishDate:"2024-01-10",author:"物业管理处",isTop:!1,status:"published"},{id:"5",title:"垃圾分类宣传教育活动",content:`为进一步推进垃圾分类工作，提高业主环保意识，物业将于近期开展垃圾分类宣传教育活动。

活动时间：1月28日上午9:00-11:00
活动地点：小区南门

现场将发放垃圾分类指南手册，并有小礼品赠送，欢迎大家积极参与！`,type:"activity",publishDate:"2024-01-08",author:"社区居委会",isTop:!1,status:"published"}],D=m("announcement",()=>{const e=v(T),s=u(()=>e.value.filter(n=>n.status==="published").length),o=u(()=>e.value.filter(n=>n.status==="draft").length),a=u(()=>e.value.filter(n=>n.isTop).length),l=u(()=>[...e.value].sort((n,t)=>n.isTop!==t.isTop?t.isTop?1:-1:new Date(t.publishDate).getTime()-new Date(n.publishDate).getTime()));function c(n){const t={...n,id:Date.now().toString()};e.value.unshift(t)}function p(n,t){const i=e.value.findIndex(h=>h.id===n);i!==-1&&(e.value[i]={...e.value[i],...t})}function d(n){const t=e.value.findIndex(i=>i.id===n);t!==-1&&e.value.splice(t,1)}function r(n){const t=e.value.find(i=>i.id===n);t&&(t.isTop=!t.isTop)}function f(n){return e.value.find(t=>t.id===n)}return{announcements:e,sortedAnnouncements:l,publishedCount:s,draftCount:o,topCount:a,addAnnouncement:c,updateAnnouncement:p,deleteAnnouncement:d,toggleTop:r,getById:f}});export{D as u};
