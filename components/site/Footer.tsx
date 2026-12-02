export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="thanks">
          <span className="mm" lang="my">ကျေးဇူးတင်ပါတယ်</span>
          <p>Thank you for reading this far.</p>
        </div>
        <small>© {new Date().getFullYear()} Sai Han Htet · Made in Bangkok</small>
      </div>
    </footer>
  );
}
