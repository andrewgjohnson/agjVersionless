// Track the number of clicks
var counter1 = 0;

// Bind an event handler regardless of jQuery version
$('#example-01-button-1').agjVersionless.bind('click', function () {
  counter1++;
  $('#example-01-counter-1').text('Counter: ' + counter1);
});
