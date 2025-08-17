// Convert to Drawing Object
// Written by Charlie Bickett
// Copyright 2025 All rights reserved.
// https://megacharlie.com

(function(){
   
   var dom = fl.getDocumentDOM(); if(dom===null) return;
   var sel = dom.selection; if(sel.length===0) return;
   var selShapes = getElementsByType(sel, 'shape'); if(selShapes.length===0) return;
   dom.union();
   
})();

// Filter elements by type
function getElementsByType(array, type) {
	return array.filter(function (el) {
		return el.elementType === type;
	});
}