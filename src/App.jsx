import './App.css'

function TopSides() {
  return <div className="top-sides"></div>
}

function TopCenter() {
  return <div className="top-center">
    <TopCenterContents name = "Ronian" />
    <TopCenterContents name = "Gulles" />
  </div>
}

function TopCenterContents(props) {
  return <div className="top-contents">{props.name}</div>
}

function TopRow() {
  return <div className="top-row">
    <TopSides />
    <TopCenter />
    <TopSides />
  </div>
}

function MiddleRow() {
  return <div className="middle-row">
    <div className="left"></div>

    <div className="right">
      <div className="middle-right-top"></div>
      <div className="middle-right-bottom"></div>
      </div>
    </div>
}

function BottomSides() {
  return <div className="bottom-sides"></div>;
}
function BottomCenter(props) {
  return <div className="bottom-center">{props.text}</div>;
}

function BottomRow() {
  return <div className="bottom-row">
    <BottomSides />
    <BottomCenter text="C-PEITEL3"/>
    <BottomCenter text="IT3A"/>
    <BottomSides />
  </div>;
}

function App() {
  return (
  <>
    <div className="container">
      <TopRow />
      <MiddleRow />
      <BottomRow />
    </div>
  </>
  )
}

export default App