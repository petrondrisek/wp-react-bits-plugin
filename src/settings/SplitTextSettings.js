import { __ } from '@wordpress/i18n';
import { memo } from '@wordpress/element';
import { TextControl, RangeControl, SelectControl } from '@wordpress/components';

const SplitTextSettings = memo(({ attributes, setAttributes }) => {
    const { 
        SplitText_text,
        SplitText_duration,
        SplitText_delay,
        SplitText_threshold,
        SplitText_textAlign,
        SplitText_rootMargin,
        SplitText_splitType
    } = attributes

    return (<>
        <TextControl
            label={ __('Text to display', 'react-bits') }
            value={ SplitText_text }
            onChange={ (value) => setAttributes({ SplitText_text: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Duration (in seconds)', 'react-bits') }
            value={ SplitText_duration }
            step={ 0.1 }
            min={ 0.1 }
            max={ 2.0 }
            onChange={ (value) => setAttributes({ SplitText_duration: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Delay (in ms)', 'react-bits') }
            value={ SplitText_delay }
            step={ 10 }
            min={ 10 }
            max={ 300 }
            onChange={ (value) => setAttributes({ SplitText_delay: value })}
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Threshold (0-1)', 'react-bits')}
            value={ SplitText_threshold }
            step={ 0.1 }
            min={ 0.1 }
            max={ 1 }
            onChange={ (value) => setAttributes({ SplitText_threshold: value })}
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <SelectControl
            label={ __('Text align', 'react-bits') }
            value={ SplitText_textAlign }
            options={[
                {label: "Left", value: "left"},
                {label: "Center", value: "center"},
                {label: "Right", value: "right"}
            ]}
            onChange={ (value) => setAttributes({ SplitText_textAlign: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Root margin (for the ScrollTrigger, in px)', 'react-bits')}
            value={ Number(SplitText_rootMargin.replace("px", "")) }
            min={ -200 }
            max={ 200 }
            step={ 10 }
            onChange={ (value) => setAttributes({ SplitText_rootMargin: `${value}px` })}
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <SelectControl
            label={ __('Split type', 'react-bits')}
            value={ SplitText_splitType }
            options={[
                {label: "Characters", value: "chars"},
                {label: "Words", value: "words"},
                {label: "Lines", value: "lines"}
            ]}
            onChange={ (value) => setAttributes({ SplitText_splitType: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />
    </>)
},
(prev, next) => {
    return (
        prev.attributes.SplitText_text === next.attributes.SplitText_text &&
        prev.attributes.SplitText_delay === next.attributes.SplitText_delay &&
        prev.attributes.SplitText_duration === next.attributes.SplitText_duration &&
        prev.attributes.SplitText_threshold === next.attributes.SplitText_threshold &&
        prev.attributes.SplitText_textAlign === next.attributes.SplitText_textAlign &&
        prev.attributes.SplitText_rootMargin === next.attributes.SplitText_rootMargin &&
        prev.attributes.SplitText_splitType === next.attributes.SplitText_splitType
    )
});

export default SplitTextSettings