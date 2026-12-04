const base=import.meta.env.BASE_URL+'characters/';
export const characterImages=['santa','reindeer','elf','snowman','gingerbread','inspector'].map(name=>base+name+'.png');
export const alertImage=base+'alert.png';
