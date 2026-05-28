import React from 'react';
import { shopDetails } from '../data/book';

function ShopInfo() {
  return (
    <div className="shop-info-card">
      <h2>🏢 ข้อมูลร้านเช่าหนังสือ</h2>
      <hr />
      <p><strong>ชื่อร้าน:</strong> {shopDetails.name}</p>
      <p><strong>เจ้าของร้าน:</strong> {shopDetails.owner}</p>
      <p><strong>ที่อยู่ติดต่อ:</strong> {shopDetails.contact}</p>
    </div>
  );
}

export default ShopInfo;