function deepFreeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(deepFreeze);Object.freeze(x);}return x;}
export const workflowSpecs=deepFreeze({
  ticket:{profiles:['saas','helpdesk'],initial:'new',states:['new','assigned','resolved','closed'],
    roles:['manager','agent','requester'],commands:['assign','resolve','reopen','close']},
  booking:{profiles:['booking','saas'],initial:'available',states:['available','reserved','confirmed'],
    roles:['customer','manager','system'],commands:['reserve','confirm','cancel','tick']},
  cms:{profiles:['cms'],initial:'draft',states:['draft','review','approved','published'],
    roles:['author','editor','publisher'],commands:['submit','approve','reject','publish']},
  lms:{profiles:['lms'],initial:'new',states:['new','enrolled','submitted','passed','failed','certified'],
    roles:['learner','instructor'],commands:['enroll','submit','grade','certify']},
  subscription:{profiles:['saas'],initial:'trial',states:['trial','active','expired','cancelled'],
    roles:['owner','admin','system'],commands:['upgrade','invite','cancel','tick']}
});
