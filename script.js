    function convert() {
      let value = document.getElementById("inputValue").value;
      let from = document.getElementById("fromUnit").value;
      let to = document.getElementById("toUnit").value;

      if (value === "") {
        document.getElementById("result").innerText = "Enter a value";
        return;
      }

      value = parseFloat(value);

      // Convert to meters first
      let meters;
      if (from === "meter") meters = value;
      if (from === "kilometer") meters = value * 1000;
      if (from === "centimeter") meters = value / 100;

      // Convert meters to target unit
      let result;
      if (to === "meter") result = meters;
      if (to === "kilometer") result = meters / 1000;
      if (to === "centimeter") result = meters * 100;

      document.getElementById("result").innerText =
        value + " " + from + " = " + result + " " + to;
    }