// Fixed illustrative observations across the Rome DST transition.
export function localizationExample(){
  const locales=[
    ['el-GR','ltr','28/03/2027','12,50 €','other'],
    ['en-GB','ltr','28/03/2027','€12.50','other'],
    ['it-IT','ltr','28/03/2027','12,50 €','other'],
    ['ar-SA','rtl','28‏/03‏/2027','‏12.50 €','two']
  ].map(([locale,dir,date,money,plural])=>({locale,observed:{lang:locale,dir,date,time:'03:30',money,plural,storedText:'Καλημέρα'}}));
  return {version:1,instant:'2027-03-28T01:30:00Z',timezone:'Europe/Rome',amount:12.5,currency:'EUR',count:2,text:'Καλημέρα',locales};
}
