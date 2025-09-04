<?php 
$element = $attributes['element'] ?? 'SplitText';
$options = [];

foreach($attributes as $k => $v) {
	if(str_starts_with($k, $element.'_')){
		$options[str_replace($element.'_', '', $k)] = $v;
	}
}
?>

<div
	<?php echo get_block_wrapper_attributes([
		'class' => 'wp-block-react-bits',
		'data-element' => $element,
		'data-options' => json_encode($options),
	]); ?>
>
Loading ...
</div>
