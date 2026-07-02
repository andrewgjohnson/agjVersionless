// Bind an event handler regardless of jQuery version
$.agjVersionless.bind($('#example-02-1'), 'click', function() {
  console.log('clicked');
});

// Trigger an event
$('#example-02-1').trigger('click');

// Unbind an event handler regardless of jQuery version
$.agjVersionless.unbind($('#example-02-1'), 'click');
