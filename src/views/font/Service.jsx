function Service() {
  return (
    <div className="container px-4">
      <div className="row py-5">
        <div className="col">
          <h1 className="mb-5 text-center">CINDY CRYSTAL 售後服務</h1>
          <p className="fs-4 mb-3 text-center">
            所有飾品售出後皆享有一次免費換線服務，需將零件完整寄回。
          </p>
          <div className="row g-4">
            <div className="col-md-6 col-12">
              <div className="card shadow-lg h-100 border-0 service-card">
                <div className="card-body p-4">
                  <h4 className="card-title mb-3 text-center">維修價格</h4>
                  <hr />
                  <ul className="list-unstyled fs-5 mt-3">
                    <li className="mb-2">水晶飾品換線： 200元</li>
                    <li className="mb-2">飾品換線 + 更換部分零件： 250元</li>
                    <li className="mb-2">飾品換線 + 更換全部零件： 350元</li>
                    <li>飾品換線 + 水晶更換： 依照報價為主</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className="card shadow-lg h-100 border-0 service-card">
                <div className="card-body p-4">
                  <h4 className="card-title mb-3 text-center">維修運費</h4>
                  <hr />
                  <ul className="list-unstyled fs-5 mt-3">
                    <li className="mb-2">售後服務完成後皆會再將水晶淨化</li>
                    <li className="mb-2">非本店售出飾品需加收 100元 淨化費</li>
                    <li className="mb-2">售後服務皆需自行負擔來回運費</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Service;
