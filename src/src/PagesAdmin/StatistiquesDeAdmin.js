import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Footer from '../PagesClient/comp/footer';
import HeaderAdmin from './comp/headerAdmin';


import { Line, Bar } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
import './../cssfiles/styleAdmin.css';



Chart.register(...registerables);
export default function StatistiquesDeAdmin() {
  const [dataBar, setDataBar] = useState([]);
  const [Date_inscription, setDate_inscription] = useState([]);



  const [NemberUtilisateur, setNemberUtilisateur] = useState([]);
  useEffect(() => {
    loadUtilisateurs();
  }, []);
  const loadUtilisateurs = async () => {
    try {
      const result = await axios.get("http://localhost:8080/NemberUtilisateur");
      setNemberUtilisateur(result.data);
      console.log(result.data)
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const [NemberUtilisateurBloque, setNemberUtilisateurBloque] = useState([]);
  useEffect(() => {
    UtilisateurBloque();
  }, []);
  const UtilisateurBloque = async () => {
    try {
      const result = await axios.get("http://localhost:8080/NemberUtilisateurBloque");
      setNemberUtilisateurBloque(result.data);
      console.log(result.data)
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const [NemberMagasin, setNemberMagasin] = useState([]);
  useEffect(() => {
    NembMagasin();
  }, []);
  const NembMagasin = async () => {
    try {
      const result = await axios.get("http://localhost:8080/NemberMagasin");
      setNemberMagasin(result.data);
      console.log(result.data)
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };


  const [proprietaireMagasin, setproprietaireMagasin] = useState([]);
  useEffect(() => {
    proprietMagasin();
  }, []);
  const proprietMagasin = async () => {
    try {
      const result = await axios.get("http://localhost:8080/proprietaireMagasin");
      setproprietaireMagasin(result.data);
      console.log(result.data)
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  const [NemberProduit, setNemberProduit] = useState([]);
  useEffect(() => {
    NembProduit();
  }, []);
  const NembProduit = async () => {
    try {
      const result = await axios.get("http://localhost:8080/NemberProduit");
      setNemberProduit(result.data);
      console.log(result.data)
    } catch (error) {
      console.error('Error loading users:', error);
    }
  };

  useEffect(() => {
    const elements = document.querySelectorAll(".element");
    elements[5].classList.add("active");
  }, []);













  useEffect(() => {
    axios.get('http://localhost:8080/Date_inscription')
      .then(response => response.data)
      .then(data => {
        setDate_inscription(data);
        console.log(data);
      })
      .catch(error => console.error(error));
  }, []);

  const chartDataPieAdmin = {
    labels: Date_inscription.map(item => item.date_inscription),
    datasets: [
      {
        label: 'Le nombre d utilisateurs par jour',
        data: Date_inscription.map(item => item.id),
        backgroundColor: 'transparent',
        borderColor: '#ff0000',
        pointBorderColor: 'transparent',
        pointBorderWidth: 1,
        tension: 0.5,
        fill: true
      }
    ]
  };
  const hoverLine = {
    id: 'hoverLine',
    fill: true
  }
  const optionsPieAdmin = {
    responsive: true,
    maintainAspectRatio: false, // Set to false to control width and height manually
    width: 500, // Set the desired width
    height: 300,

    plugins: {
      hoverLine,
      legend: true
    },

    scales: {
      x: {
        grid: {
          display: true
        }
      },
      fill: true,
      y: {

        grid: {
          borderDash: [10]
        },
        ticks: {
          stepSize: 1 // Specify the interval between each tick/grid line
        },
        beginAtZero: true, // Start the y-axis from zero
        max: 'auto'
      }
    },
  };
  useEffect(() => {
    axios.get('http://localhost:8080/AllVille')
      .then(response => response.data)
      .then(data => {
        setDataBar(data);
      })
      .catch(error => console.error(error));
  }, []);
  const chartDataBarAdmin = {
    labels: dataBar.map(item => item.ville),
    datasets: [
      {
        label: 'Nombre commande',
        data: dataBar.map(item => item.id),
        borderColor: 'black',
        backgroundColor: [
          '#000000', '#ADFF2F', '#008000', '#808000', '#000080', '#800080', '#008080', '#808080', '#C0C0C0', '#FF0000',
          '#00FF00', '#FFFF00', '#0000FF', '#FF00FF', '#00FFFF', '#FFFFFF', '#FFFAFA', '#F0F8FF', '#FAEBD7', '#00FFFF',
          '#7FFFD4', '#F0FFFF', '#F5F5DC', '#FFE4C4', '#000000', '#FFEBCD', '#0000FF', '#8A2BE2', '#A52A2A', '#DEB887',
          '#5F9EA0', '#7FFF00', '#D2691E', '#FF7F50', '#6495ED', '#FFF8DC', '#DC143C', '#00FFFF', '#00008B', '#008B8B',
          '#B8860B', '#A9A9A9', '#006400', '#BDB76B', '#8B008B', '#556B2F', '#FF8C00', '#9932CC', '#8B0000', '#E9967A',
          '#8FBC8F', '#483D8B', '#2F4F4F', '#00CED1', '#9400D3', '#FF1493', '#00BFFF', '#696969'
        ],
        barThickness: 20
      }
    ]
  };
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false, // Set to false to control width and height manually
    width: 500, // Set the desired width
    height: 200// Set the desired height
  };
  console.log("utilisateur" + { NemberUtilisateurBloque })
  return (
    <>
      <HeaderAdmin />
      <style>
        {`
          .container {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f2f2f2;
          }

          .boxChallengeRight {
            width: 400px;
            padding: 20px;
            background-color: #fff;
            border-radius: 10px;
            box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
          }

          .form-group {
            margin-bottom: 20px;
          }

          label {
            font-weight: bold;
          }

          select, button {
            width: 100%;
            padding: 10px;
            border-radius: 5px;
            border: 1px solid #ccc;
            background-color: #f9f9f9;
            font-size: 16px;
          }

          button {
            cursor: pointer;
            background-color: #4CAF50;
            color: white;
            font-weight: bold;
            transition: background-color 0.3s;
          }

          button:hover {
            background-color: #45a049;
          }
        `}
      </style>
      <div className='cart' style={{ marginTop: '130px' }}>
        <div className='cartAdmin'>
          <i className="fas fa-user fa-3x"></i>
          <h1>L'utilisateurs</h1>
          <h5><h5>{NemberUtilisateur}</h5></h5>
        </div>
        <div className='cartAdmin'>
          <i class="fas fa-user-slash"></i>

          <h1>Bloque</h1>
          <h5>{NemberUtilisateurBloque}</h5>
        </div>
        <div className='cartAdmin'>
          <i class="fas fa-store"></i>
          <h1>Magasin</h1>
          <h5>{NemberMagasin}</h5>
        </div>
        <div className='cartAdmin'>
          <i class="fas fa-user-tie"></i>


          <h1>Vendor</h1>
          <h5>{proprietaireMagasin}</h5>
        </div>
        <div className='cartAdmin'>
          <i class="fas fa-shopping-bag"></i>

          <h1>Produit</h1>
          <h5>{NemberProduit}</h5>
        </div>
      </div>
      <div className='chartDataPieAdmin'>
        <Line data={chartDataPieAdmin} options={optionsPieAdmin} /></div>
      <div className='chartDataBarAdmin'>
        <Bar data={chartDataBarAdmin} options={chartOptions} />
      </div>
    </>
  )
}
