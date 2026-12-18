export const selection = [
  ['1514888286974-6c03e2ca1dba','Petit museau',['portrait','moustaches']],
  ['1573865526739-10659fec78a5','Regard de velours',['roux','portrait']],
  ['1518791841217-8f162f1e1131','À pas de velours',['tigré','chat']],
  ['1543852786-1cf6624b9987','La belle pause',['portrait','chat']],
  ['1495360010541-f48722b34f7d','Entre deux rêves',['sieste','calme']],
  ['1511044568932-338cba0ad803','Les yeux doux',['moustaches','portrait']]
].map(([id,title,tags])=>({id,title,tags,src:'https://images.unsplash.com/photo-'+id+'?auto=format&fit=crop&w=850&q=85'}));
