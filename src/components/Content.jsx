import "../styles/Content.scss";

function Content({ content }) {

  return (
    <div className="content">

      <h1>{content}</h1>

      <p>
        This is the {content} page content.
      </p>

    </div>
  );
}

export default Content;