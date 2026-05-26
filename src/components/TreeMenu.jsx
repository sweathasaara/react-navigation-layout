import { useState } from "react";

function TreeMenu({ title, items, setContent }) {

  const [open, setOpen] = useState(false);

  return (

    <div>

      <div
        className="menu-item"
        onClick={() => setOpen(!open)}
      >
        {title}
      </div>

      {open && (

        <div className="submenu">

          {items.map((item, index) => (

            <div
              key={index}
              className="submenu-item"
              onClick={() => setContent(item)}
            >
              {item}
            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default TreeMenu;