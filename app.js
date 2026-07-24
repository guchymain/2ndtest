function changeStyle() {
      const box = document.getElementById("box");

      
      box.textContent = "Style Changed!";

      
      box.classList.remove("bg-gray-300", "text-black", "text-lg");
      box.classList.add("bg-green-500", "text-white", "text-3xl");
    }