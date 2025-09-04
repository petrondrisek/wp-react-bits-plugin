<?php
/**
 * Plugin Name:       React bits block
 * Description:       An interactive block with the Interactivity API.
 * Version:           1.0.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            Petr Ondříšek
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       react-bits
 *
 * @package           po-personal
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if(!defined('WEB_URI')) define('WEB_URI', get_site_url());
if(!defined('CONTENT_PATH')) define('CONTENT_PATH', ABSPATH);

function po_personal_react_bits_block_init() {
	// Attributes
	$blockJson = json_decode(file_get_contents(CONTENT_PATH . "/wp-content/plugins/react-bits/build/block.json"), true);
	$splitText = json_decode(file_get_contents(CONTENT_PATH . "/wp-content/plugins/react-bits/src/attributes/SplitText.json"), true);
	$circularGallery = json_decode(file_get_contents(CONTENT_PATH . "/wp-content/plugins/react-bits/src/attributes/CircularGallery.json"), true);
	$infiniteMenu = json_decode(file_get_contents(CONTENT_PATH . "/wp-content/plugins/react-bits/src/attributes/InfiniteMenu.json"), true);
	$darkVeil = json_decode(file_get_contents(CONTENT_PATH . "/wp-content/plugins/react-bits/src/attributes/DarkVeil.json"), true);

	// Register
	register_block_type( __DIR__ . '/build', [
		"attributes" => array_merge(
			$blockJson["attributes"] ?? [],
			$splitText ?? [],
			$circularGallery ?? [],
			$infiniteMenu ?? [],
			$darkVeil ?? []
		)
	]);
}
add_action( 'init', 'po_personal_react_bits_block_init' );
