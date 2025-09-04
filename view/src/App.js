import { useEffect, useState } from 'react';

function App({ rootElement }) {
  const [ Comp, setComp ] = useState(null);
  const [ options, setOptions ] = useState({});

  useEffect(() => {
    const componentName = rootElement.getAttribute("data-element") ?? "SplitText";
    const optionsAttr = rootElement.getAttribute("data-options") ?? null;

    if(optionsAttr !== null) {
      const optionsJson = JSON.parse(optionsAttr);

      if(optionsJson && typeof optionsJson === "object" && !Array.isArray(optionsJson)) {
        setOptions(optionsJson);
      }
    }

    // Dynamically import the component
    import(`./react-bits/${componentName}`)
      .then((module) => {
			  setComp(() => module.default);
		  })
      .catch((err) => {
        console.error(err);
      });
  }, [rootElement]);

  return (
    <div className="wp-block-react-bits-container" style={{ position: "relative" }}>
        {Comp && <Comp {...options} />}
    </div>
  );
}

export default App;
