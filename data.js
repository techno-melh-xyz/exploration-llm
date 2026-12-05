export const MODELS={base:{name:'Qwen2.5-0.5B Base',repo:'onnx-community/Qwen2.5-0.5B'},instruct:{name:'Qwen2.5-0.5B Instruct',repo:'onnx-community/Qwen2.5-0.5B-Instruct'}};
export const EMBED_REPO='Xenova/paraphrase-multilingual-MiniLM-L12-v2';
export const examples={
 fr:{label:'Français',texts:['La capitale de la France est','Explique pourquoi le ciel est bleu.','Le chat dormait sur','Dans un futur lointain, les robots']},
 en:{label:'Anglais',texts:['The capital of France is','Explain why the sky is blue.','The cat was sleeping on','In the distant future, robots']},
 zh:{label:'Chinois simplifié',texts:['法国的首都是','解释为什么天空是蓝色的。','猫睡在','在遥远的未来，机器人']},
 'zh-Hant':{label:'Chinois traditionnel',texts:['法國的首都是','解釋為什麼天空是藍色的。','貓睡在','在遙遠的未來，機器人']},
 es:{label:'Espagnol',texts:['La capital de Francia es','Explica por qué el cielo es azul.','El gato dormía sobre','En un futuro lejano, los robots']},
 de:{label:'Allemand',texts:['Die Hauptstadt Frankreichs ist','Erkläre, warum der Himmel blau ist.','Die Katze schlief auf','In ferner Zukunft werden Roboter']},
 ja:{label:'Japonais',texts:['フランスの首都は','空が青い理由を説明してください。','猫が寝ていたのは','遠い未来、ロボットは']},
 ar:{label:'Arabe',texts:['عاصمة فرنسا هي','اشرح لماذا السماء زرقاء.','كانت القطة تنام على','في المستقبل البعيد، ستقوم الروبوتات']}
};
export const pairs=[
 {name:'Français — avocat',a:'L’avocat défend son client devant le tribunal.',b:'Je mange un avocat avec des tomates.',target:'avocat'},
 {name:'Français — souris',a:'La souris mange un morceau de fromage.',b:'La souris permet de déplacer le curseur.',target:'souris'},
 {name:'Français — glace',a:'Je mange une glace à la vanille.',b:'La glace recouvre le lac en hiver.',target:'glace'},
 {name:'Anglais — bank',a:'She works at the bank and manages accounts.',b:'They sat on the bank of the river.',target:'bank'},
 {name:'Anglais — bat',a:'A bat flies through the cave.',b:'He hit the ball with a bat.',target:'bat'},
 {name:'Chinois — 花',a:'花在春天开放。',b:'我花了很多钱。',target:'花'},
 {name:'Espagnol — banco',a:'Me senté en un banco del parque.',b:'El banco me prestó dinero.',target:'banco'},
 {name:'Allemand — Bank',a:'Ich sitze auf einer Bank im Park.',b:'Ich arbeite bei einer Bank.',target:'bank'},
 {name:'Japonais — はし (homonymie)',a:'はしでご飯を食べる。',b:'はしを渡って学校へ行く。',target:'はし'}
];
