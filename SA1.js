import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- GLOBAL VARIABLES ---
let scene, camera, renderer, controls;
let star;


let mass = 1.0;


const container = document.getElementById('canvas-container');
const massSlider = document.getElementById('mass-slider');
const massVal = document.getElementById('mass-val');
const triggerBtn = document.getElementById('trigger-btn');
const resetBtn = document.getElementById('reset-btn');
const classVal = document.getElementById('class-val');
const statusVal = document.getElementById('status');

