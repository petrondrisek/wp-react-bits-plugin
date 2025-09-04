import { __ } from '@wordpress/i18n';
import { memo } from '@wordpress/element';
import { SelectControl } from '@wordpress/components';

const ElementSettings = memo(({ attributes, setAttributes }) => {
    const { element } = attributes;

    return (
        <fieldset>
            <SelectControl
                label={ __('Element', 'react-bits') }
                value={ element }
                options={ [
                    { label: 'Split text', value: 'SplitText' },
                    { label: 'Circular Gallery', value: 'CircularGallery' },
                    { label: 'Dark Veil', value: 'DarkVeil'},
                    { label: 'Infinite Menu', value: 'InfiniteMenu'}
                ] }
                onChange={ ( value ) => setAttributes({ element: value }) }
                __next40pxDefaultSize
                __nextHasNoMarginBottom
            />
        </fieldset>
    )

},
(prev, next) => {
    return (
        prev.attributes.element === next.attributes.element
    )
});

export default ElementSettings;