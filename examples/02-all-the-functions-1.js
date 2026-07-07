// Bind an event handler regardless of jQuery version
$.agjVersionless.bind($('#example-02-1'), 'click', function () {
  if (console && console.log) {
    console.log('clicked 1');
  }
});

// Trigger an event
$('#example-02-1').trigger('click');

// Unbind an event handler regardless of jQuery version
$.agjVersionless.unbind($('#example-02-1'), 'click');

// Bind an event handler using the on() method
$.agjVersionless.on($('#example-02-1'), 'click', function () {
  if (console && console.log) {
    console.log('clicked 2');
  }
});

// Trigger an event
$('#example-02-1').trigger('click');

// Unbind an event handler using the off() method
$.agjVersionless.off($('#example-02-1'), 'click');
