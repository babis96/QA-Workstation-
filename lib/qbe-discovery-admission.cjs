'use strict';
function assessAdmission({mode,permission,robotsAllowed,method,status}={}){
 if(mode!=='authorized-live'||permission!==true||robotsAllowed!==true)return {allowed:false,reason:'permission_required'};
 if(!['GET','HEAD'].includes(method))return {allowed:false,reason:'method_blocked'};
 if([401,403,429].includes(status))return {allowed:false,reason:'stop_status'};
 return {allowed:false,reason:'external_execution_disabled'};
}
module.exports={assessAdmission};
