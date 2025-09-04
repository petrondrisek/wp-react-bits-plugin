import { __ } from '@wordpress/i18n';
import { useEffect, useState, useMemo } from '@wordpress/element';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import ElementSettings from './settings/ElementSettings';
import SplitTextSettings from './settings/SplitTextSettings';
import CircularGallerySettings from './settings/CircularGallerySettings';
import InfiniteMenuSettings from './settings/InfiniteMenuSettings';
import DarkVeilSettings from './settings/DarkVeilSettings';

export default function Edit( { attributes, setAttributes } ) {
	const { element } = attributes;
	const [ Comp, setComp ] = useState(null);

	const blockProps = useBlockProps({
		className: 'wp-block-react-bits',
	});

	useEffect(() => {
		const componentName = element ?? 'SplitText';

		import(`./react-bits/${componentName}`)
		.then((module) => {
				setComp(() => module.default);
			})
		.catch((err) => {
			console.error(err);
		});
	}, [element]);

	const compProps = useMemo(() => {
		return Object.entries(attributes).reduce((a, [key, value]) => {
			if (key.startsWith(`${element}_`)) {
			let prop = key.replace(`${element}_`, '');
			a[prop] = value;
			}
			return a;
		}, {});
	}, [attributes, element]);

	return (
		<>
		<InspectorControls group="settings">
			<div style={{ padding: '1rem' }}>
				<ElementSettings attributes={attributes} setAttributes={setAttributes} />

				{element === "SplitText" && <SplitTextSettings attributes={attributes} setAttributes={setAttributes} />}
				{element === "CircularGallery" && <CircularGallerySettings attributes={attributes} setAttributes={setAttributes} />}
				{element === "InfiniteMenu" && <InfiniteMenuSettings attributes={attributes} setAttributes={setAttributes} />}
				{element === "DarkVeil" && <DarkVeilSettings attributes={attributes} setAttributes={setAttributes} />}
			</div>
		</InspectorControls>

		<div { ...blockProps }>
			{Comp ? <Comp {...compProps} /> : <p>Error occured, selected component is empty - element: {element}</p>}
		</div>
		</>
	);
}
