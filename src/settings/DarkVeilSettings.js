import { __ } from '@wordpress/i18n';
import { memo } from '@wordpress/element';
import { RangeControl } from '@wordpress/components';

const DarkVeilSettings = memo(({ attributes, setAttributes }) => {
    const { 
        DarkVeil_speed,
        DarkVeil_hueShift,
        DarkVeil_noiseIntensity,
        DarkVeil_scanlineFrequency,
        DarkVeil_scanlineIntensity,
        DarkVeil_warpAmount
    } = attributes

    return (<>
        <RangeControl
            label={ __('Speed', 'react-bits') }
            value={ DarkVeil_speed }
            step={ 0.1 }
            min={ 0.1 }
            max={ 3 }
            onChange={ (value) => setAttributes({ DarkVeil_speed: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />
        
        <RangeControl
            label={ __('Hue shift', 'react-bits') }
            value={ DarkVeil_hueShift }
            step={ 5 }
            min={ 0 }
            max={ 360 }
            onChange={ (value) => setAttributes({ DarkVeil_hueShift: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Noise intensity', 'react-bits') }
            value={ DarkVeil_noiseIntensity }
            step={ 0.01 }
            min={ 0.01 }
            max={ 0.2 }
            onChange={ (value) => setAttributes({ DarkVeil_noiseIntensity: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Scanline frequency', 'react-bits') }
            value={ DarkVeil_scanlineFrequency }
            step={ 0.25 }
            min={ 0.5 }
            max={ 5 }
            onChange={ (value) => setAttributes({ DarkVeil_scanlineFrequency: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Scanline intensity', 'react-bits') }
            value={ DarkVeil_scanlineIntensity }
            step={ 0.01 }
            min={ 0 }
            max={ 1 }
            onChange={ (value) => setAttributes({ DarkVeil_scanlineIntensity: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />

        <RangeControl
            label={ __('Warp amount', 'react-bits') }
            value={ DarkVeil_warpAmount }
            step={ 0.1 }
            min={ 0 }
            max={ 5 }
            onChange={ (value) => setAttributes({ DarkVeil_warpAmount: value }) }
            __nextHasNoMarginBottom
            __next40pxDefaultSize
        />
    </>)
},
(prev, next) => {
    return (
        prev.attributes.DarkVeil_speed === next.attributes.DarkVeil_speed &&
        prev.attributes.DarkVeil_hueShift === next.attributes.DarkVeil_hueShift &&
        prev.attributes.DarkVeil_noiseIntensity === next.attributes.DarkVeil_noiseIntensity &&
        prev.attributes.DarkVeil_scanlineFrequency === next.attributes.DarkVeil_scanlineFrequency &&
        prev.attributes.DarkVeil_scanlineIntensity === next.attributes.DarkVeil_scanlineIntensity &&
        prev.attributes.DarkVeil_warpAmount === next.attributes.DarkVeil_warpAmount
    )
});

export default DarkVeilSettings