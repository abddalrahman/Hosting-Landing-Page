let database_spans = document.querySelectorAll('.plane-services span span.database');
let not_support_serv = document.querySelectorAll('.plane-services span span.not-support:first-of-type');
let price_spans = document.querySelectorAll('.plan .price span:first-of-type');
let period_spans = document.querySelectorAll('.plan .price span:last-of-type');
let note_spans = document.querySelectorAll('.plan .note');
let Bas_span = document.querySelector('.plan-type span:first-of-type');
let prem_span = document.querySelector('.plan-type span:last-of-type');
let btn_container = document.querySelector('.radio-btn');
let btn_span = document.querySelector('.radio-btn span');
let open_menu = document.querySelector('nav i.open-menu');

// open and close menu
if(open_menu){
	open_menu.addEventListener('click', function(){
		document.querySelector('nav ul.menu').classList.toggle('show')
	})
}

btn_container.addEventListener('click', function(){
	btn_span.classList.toggle('year');

	if(btn_span.classList.contains('year')){
		price_spans.forEach(function(span){
			let span_val = span.textContent.replace('$','').trim();
			let in_year = (span_val*12) * 0.8;
			span.textContent = `$ ${in_year.toFixed(2)}`;
		});
		period_spans.forEach(function(span){
			span.textContent = "Per Year"
		});
	}else{
		price_spans.forEach(function(span){
			let span_val = span.textContent.replace('$','').trim();
			let in_year = (span_val*1.25) / 12;
			span.textContent = `$ ${in_year.toFixed(2)}`;
		});
		period_spans.forEach(function(span){
			span.textContent = "Per month"
		});
		
	}
});

prem_span.addEventListener('click', function(){
	if(! prem_span.classList.contains('active')){
		prem_span.classList.add('active');
		Bas_span.classList.remove('active');
		price_spans.forEach(function(span){
			let span_val = span.textContent.replace('$','').trim();
			span.textContent = `$ ${(span_val*2).toFixed(2)}`;
		});
		not_support_serv.forEach(function(icon){
			icon.textContent='check';
		})
		database_spans.forEach(function(info){
			info.textContent= 'Unlimited Database';
		});
		note_spans.forEach(function(span){
			span.textContent = "Unlimited Database 🤩"
		});
	}
});

Bas_span.addEventListener('click', function(){
	if(! Bas_span.classList.contains('active')){
		Bas_span.classList.add('active');
		prem_span.classList.remove('active');
		price_spans.forEach(function(span){
			let span_val = span.textContent.replace('$','').trim();
			span.textContent = `$ ${(span_val/2).toFixed(2)}`;
		});
		not_support_serv.forEach(function(icon){
			icon.textContent='close';
		})
		let num = 2
		database_spans.forEach(function(info){
			info.textContent= `${num} GB Database`;
			num*=2;
		});
		note_spans.forEach(function(span){
			span.textContent = "Low cost, excellent service 😊"
		});
	}
});