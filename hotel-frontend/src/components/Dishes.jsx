import React from 'react'
import roasted_chicken from '../assets/roasted_chicken.png'
import grilled_beef_steak from '../assets/grilled_beef_steak.png'
import grilled_meat from '../assets/grilled_meat.png'

const Dishes = () => {
  return (
    <div>
      <style>
        {`
        /* Featured Dishes Section */
        .featured-dishes{
            text-align: center;
            padding: 50px 20px;
            background-color: #e7e7e7ff;
        }
        .featured-dishes h2{
            font-size: 2rem;
            color: #333;
            margin-bottom: 1.5rem;
        }
        .dish-grid{
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 20px;
            margin-bottom: 2rem;
        }
        .dish-item{
            background-color: #fff;
            border-radius: 50px;
            overflow: hidden;
            height: 90%;
            width: 100%;
            box-shadow: 0px;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            padding: 20px;
            text-align: center;
            transition: transform 0.3s ease;
        }
        .dish-item img{
            width: 100%;
            height: auto;
            border-radius: 8px;
            margin-bottom: 15px;
        }
        .dish-item h3{
            font-size: 1.5rem;
            color: #444;
            margin-bottom: 10px;
        }
        .dish-item p{
            font-size: 1rem;
            color: #555;
            line-height: 1.5;
            margin-bottom: 15px;
        }
        .dish-item:hover{
            transform: scale(1.05);
        }
        .menu-btn{
            padding: 12px 25px;
            font-size: 1.1rem;
            color: #fff;
            background-color: #ffce00;
            border: none;
            border-radius: 15px;
            cursor: pointer;
            transition: background 0.3s ease;
        }
        .menu-btn:hover{
            background-color: #fbbf5e;
        }
        /*Responsive Design */
        @media (max-width: 768px){
            .featured-dishes h2{
                font-size: 2rem;
            }
            .dish-item h3{
                font-size: 1.3rem;
            }
            .dish-item p{
                font-size: 0.9rem;
            }
        }
        `}
      </style>
      <section className="featured-dishes">
        <h2>Our Signature Dishes</h2>
        <div className="dish-grid">
          {/*Dish 1*/}
          <div className="dish-item">
            <img src={roasted_chicken} alt="Roasted Chicken" />
            <h3>Roasted Chicken</h3>
            <p>A perfect blend of spices and fresh herbs, served with seasonal vegetables.</p>
          </div>
          {/*Dish 2*/}
          <div className="dish-item">
            <img src={grilled_beef_steak} alt="Grilled Beef Steak" />
            <h3>Grilled Beef Steak</h3>
            <p>Juicy beef patty with fresh toppings and homemade sauce on a brioche bun.</p>
          </div>
          {/*Dish 3*/}
          <div className="dish-item">
            <img src={grilled_meat} alt="Grilled Meat" />
            <h3>Grilled Meat</h3>
            <p>Rich and creamy pasta with pancetta, parmesan, and a hint of black pepper.</p>
          </div>
        </div>
        <button className="menu-btn">
          Explore Full Menu
        </button>
      </section>
    </div>
  )
}

export default Dishes