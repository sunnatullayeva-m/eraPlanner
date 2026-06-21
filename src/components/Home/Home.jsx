import './Home.css'
import { useNavigate } from 'react-router-dom'; // 1. Import qilish

function Home() {

    const navigate = useNavigate(); // 2. Hook'ni chaqirib olish

  const handleClick = () => {
    navigate('/table'); // 3. Qaysi yo'lga o'tishni yozish
  };

    return (
        <div>

            <header className='header'>



                <button class="era-btn" onClick={handleClick}>
                    EraPlanner
                    <span class="arrow">→</span>
                </button>


            </header>

        </div>
    )
}

export default Home