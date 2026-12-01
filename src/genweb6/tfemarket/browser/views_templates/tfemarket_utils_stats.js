$(document).ready(function () {
  tfe = $('.returnTFE')

  // Accessibilitat (WCAG 2.1.1): les cel·les clicables i els mercats del
  // diàleg només responien al clic. Es fan enfocables com a enllaços i
  // s'activen amb Intro o Espai.
  function keyboardActivable($els) {
    $els.attr({ tabindex: '0', role: 'link' }).on('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        $(this).trigger('click');
      }
    });
  }
  $('.redirect').each(function () {
    $(this).wrapInner('<span class="redirect-link"></span>');
  });
  keyboardActivable($('.redirect-link'));
  keyboardActivable($('.returnTFE'));

  $('.redirect').on('click', function(){
    filters = $(this).attr('data-filters');

    if(tfe.length == 1){
      urlTFE = tfe.attr('data-href') + filters;
      window.open(urlTFE);
    }else{
      urlTFE = []
      $.each(tfe, function(){
        urlTFE.push($(this).attr('data-href') + filters);
      });
      $('#dialogTFE').dialog({modal: true});

      $('.returnTFE').on('click', function(){
        urlTFE = $(this).attr('data-href') + filters;
        $("#dialogTFE").dialog('close');
        window.open(urlTFE);
      });
    }
  });
});
