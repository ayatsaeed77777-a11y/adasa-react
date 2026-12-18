import React from 'react'
import { Link } from 'react-router-dom'


export default function Footer() {
    return (
        <div>


            <footer dir="rtl" style={{ backgroundColor: '#1a1a2e', color: '#e0e0e0', padding: '50px 20px', fontFamily: 'system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif', textAlign: 'right' }}>
                <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 30 }}>
                    {/* العمود الأول */}
                    <div>
                        <h3 style={{
                            color: '#ffffff', fontSize: '1.1rem', marginTop: 0
                            , marginBottom: 12
                        }}>عدسه</h3>
                        <p style={{
                            fontSize: '0.9rem', lineHeight: '1.7',
                            color: '#b0b0c0', margin: 0
                        }}
                        >مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. .</p>
                    </div>
                    {/* العمود الثاني */}
                    <div>
                        <h3 style={{
                            color: '#ffffff', fontSize: '1.1rem',
                            marginTop: 0, marginBottom: 12
                        }}>استكشف</h3>
                        <ul>
                            <li>الريسيه</li>
                            <li>المدونه</li>
                            <li>من نحن </li>


                        </ul>
                    </div>

                    {/* العمود الثالث */}
                    <div>
                        <h3 style={{
                            color: '#ffffff', fontSize:
                                '1.1rem', marginTop: 0, marginBottom: 12
                        }}> التصفيات</h3>
                        <ul>
                            <li>اضاء</li>
                            <li>بوترىه</li>
                            <li>مناظر </li>
                            <li>تقنىات</li>

                        </ul>


                    </div>
                    {/* العمود الرابع */}
                    <div>
                        <h3 style={{
                            color: '#ffffff', fontSize: '1.1rem',
                            marginTop: 0, marginBottom: 12
                        }}> ابقي علي اتطلاع</h3>
                        <p style={{
                            fontSize: '0.9rem', lineHeight: '1.7',
                            color: '#b0b0c0', margin: 0
                        }}>اشترك للحصول على أحدث المقالات والتحديثات.</p>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                            <input type="email" placeholder="أدخل بريدك الإلكتروني" required style={{ padding: '10px 12px', border: '1px solid #3a3a52', borderRadius: 6, backgroundColor: '#252540', color: '#ffffff', fontSize: '0.9rem', boxSizing: 'border-box' }} />
                            <button type="submit"
                                style={{
                                    padding: '10px 16px', border: 'none',
                                    borderRadius: 6, backgroundColor: '#6c63ff',
                                    color: '#ffffff', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer'
                                }}>
                                اشترك الآن</button>
                        </form>
                    </div>
                </div>
            </footer>



        </div>
    )
}



