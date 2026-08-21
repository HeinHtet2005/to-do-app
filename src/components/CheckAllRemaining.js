export default function CheckAllRemaining({countRemaining,checkAll}) {
  return (
    <div className="check-all-container">
      <div>
        <button className="button" onClick={checkAll}>Check All</button>
      </div>

      <span>{countRemaining} item{countRemaining > 1?"s":" "} remaining</span>
    </div>
  );
}
