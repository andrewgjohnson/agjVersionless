// Track the number of clicks
var counter2 = 0;

// Bind an event handler regardless of jQuery version
$.agjVersionless.bind($('#example-01-button-2'), 'click', function () {
  counter2++;
  $('#example-01-counter-2').text('Counter: ' + counter2);
});
