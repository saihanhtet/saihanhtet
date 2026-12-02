import { Plane } from "lucide-react";

export default function BoardingPass() {
  return (
    <div className="pass" role="img" aria-label="A one-way boarding pass from Yangon to Bangkok, 9 December 2023, for Sai Han Htet">
      <div className="pass-main">
        <div className="pass-top">
          <span>Boarding pass</span>
          <b>One way</b>
        </div>
        <div className="pass-route">
          <div>
            <div className="code">RGN</div>
            <div className="city">Yangon</div>
          </div>
          <div className="path"><Plane /></div>
          <div style={{ textAlign: "right" }}>
            <div className="code">BKK</div>
            <div className="city">Bangkok</div>
          </div>
        </div>
        <dl className="pass-fields">
          <div><dt>Passenger</dt><dd>SAI HAN HTET</dd></div>
          <div><dt>Date</dt><dd>09 DEC 2023</dd></div>
          <div><dt>Seat</dt><dd>Window</dd></div>
          <div><dt>Carry-on</dt><dd>Laptop, hope</dd></div>
        </dl>
      </div>
      <div className="pass-stub">
        <span className="eyebrow">Chapter</span>
        <span className="mini">Two</span>
        <div className="barcode" aria-hidden />
      </div>
    </div>
  );
}
