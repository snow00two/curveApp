/* cycloid, epicycloid, hypocycloid  */
const SPEED_RATIO = 0.01 ;
const BASE_LINE_Y = 350 ;
const BACK_COLOR = [150,180,120] ;
const FILL_COLOR = [200,200,200] ;

let figureSelect ;
let mRatio ;//ratio m : main parameter
let nRatio ;//ratio n : secondary parameter

let widthCanvas; //be defined in setup
let heightCanvas;//be defined in setup

function setup(){
  widthCanvas = windowWidth;
  heightCanvas = windowHeight;
  figureSelect = createSelect() ;
  figureSelect.option( 'cycloid', 'cycloid' ) ;
  figureSelect.option( 'epicycloid', 'epicycloid' ) ;
  figureSelect.option( 'hypocycloid','hypocycloid') ;
  figureSelect.selected('epicycloid') ; 
  figureSelect.position( widthCanvas - 120 , 10 );
  figureSelect.changed( resetNum ) ;

  mRatio = createSelect() ;//Main parameter
  mRatio.option('m = 1', 1) ;
  mRatio.option('m = 2', 2) ;
  mRatio.option('m = 3', 3) ;
  mRatio.option('m = 4', 4) ;
  mRatio.selected(2);
  mRatio.position( widthCanvas - 100, 40) ; 
  mRatio.changed( resetNum ) ;

  nRatio = createSelect() ;
  nRatio.option('n = 1', 1) ;
  nRatio.option('n = 2', 2) ;
  nRatio.option('n = 3', 3) ;
  nRatio.option('n = 4', 4) ;
  nRatio.selected(1) ;
  nRatio.position(widthCanvas - 100, 70) ;
  nRatio.changed( resetNum ) ;

  createCanvas(widthCanvas, heightCanvas) ;
  background(BACK_COLOR) ;
}

let i = 0;
function draw(){
  let scaleCanvas = min(widthCanvas, heightCanvas);
  let radiusE = scaleCanvas/3 ; //
  let radiusC = scaleCanvas/6 ;
  let m = mRatio.value() ;//Here m, n are not treated as numbers
  let n = nRatio.value() ;
  m = float(m); //We need to change m, n into floats here
  n = float(n);

  if( figureSelect.value() == 'epicycloid' ){
    let radiusMain = radiusE * m/( m + 2 * n) ;
    let radiusCircle = radiusE * n/( m + 2 * n) ;//keep the dimention of figures.

    let perioD = 1;
    if(m == 1 && n == 2 || m == 3 && n == 2 || m == 2 && n == 4 ) {
      perioD = 2;
    } else if (m == 1 && n == 3 || m == 2 && n == 3 || m== 4 && n == 3 ){
      perioD = 3;
    } else if (m == 1 && n == 4 || m == 3 && n == 4 ){
      perioD = 4;
    } 
  
    translate(widthCanvas/2, heightCanvas/2);
    background(BACK_COLOR);

    let nameC = '';
    if (m == 1 && n == 1 ||m == 2 && n == 2 ||m == 3 && n == 3 ||m == 4 && n == 4 ){
      nameC = 'cardioid';
    }
    textSize(20);
    fill(0);
    text(nameC, widthCanvas/2 -100, -heightCanvas/2+120);

    fill(200);
    circle(0, 0, 2 * radiusMain);

    let contactAngle = PI + i * SPEED_RATIO;
    let centerX = (radiusMain + radiusCircle) * cos(contactAngle);
    let centerY = (radiusMain + radiusCircle) * sin(contactAngle);
    fill(FILL_COLOR);
    circle(centerX, centerY, 2 * radiusCircle);

    let advancedAngle = ( 1 + m/n ) * float(i) * SPEED_RATIO;
    let movingX = centerX + radiusCircle * cos(advancedAngle) ;
    let movingY = centerY + radiusCircle * sin(advancedAngle) ;
    line(centerX, centerY, movingX, movingY);
    strokeWeight(5);
    point(movingX, movingY);

    for(let j=0 ; j<i ; j++){ //draw an arc of epicycloid
      let tmpAngle = PI + float(j) * SPEED_RATIO;
      let tmpadvAngle = ( 1 + m/n ) * float(j) * SPEED_RATIO;
      let tmpCenterX = (radiusMain + radiusCircle) * cos(tmpAngle) ;
      let tmpCenterY = (radiusMain+  radiusCircle) * sin(tmpAngle) ;
      let eCycloidX = tmpCenterX + radiusCircle * cos(tmpadvAngle) ;
      let eCycloidY = tmpCenterY + radiusCircle * sin(tmpadvAngle) ;
      strokeWeight(3);
      point(eCycloidX,eCycloidY);
    }
    strokeWeight(1);

    // 2 * implies drawing twice 
    if(contactAngle - PI < 2 * perioD * 2 * PI){//the initial condition: contactAngle = PI 
      i++ ;
    } else {
      background(BACK_COLOR);
      i=0 ;
    }
  } else if (figureSelect.value() == 'cycloid') {

    let radiusCircle = radiusC /n ;

    background(BACK_COLOR);
    line(0,BASE_LINE_Y,widthCanvas,BASE_LINE_Y) ;
  
    let centerX = radiusCircle + i ;
    let centerY = BASE_LINE_Y - radiusCircle ;
    let contactAngle = HALF_PI +  float(i)/ radiusCircle ;
    let movingX = centerX + radiusCircle * cos(contactAngle)  ;
    let movingY = centerY + radiusCircle * sin(contactAngle)  ;
  
    fill(FILL_COLOR);
    circle(centerX, centerY, 2 * radiusCircle) ;
  
    line(centerX, centerY, movingX, movingY) ;
    strokeWeight(5);
    point(movingX, movingY);
  
    for(let j=0 ; j<i ; j++ ){ //draw an arc of cycloid
      let tmpAngle = HALF_PI +  float(j)/ radiusCircle ;
      let tmpCenterX = radiusCircle  + j ;
      let tmpCenterY = centerY;
      let cycloidX = tmpCenterX + radiusCircle * cos(tmpAngle)  ;
      let cycloidY = tmpCenterY + radiusCircle * sin(tmpAngle)  ;
      strokeWeight(3) ;
      point(cycloidX,cycloidY) ;
    }
    strokeWeight(1) ;
  
    if(movingX < widthCanvas){
      i++ ;
    } else{
      i=0 ;
    }
  } else if (figureSelect.value() == 'hypocycloid') {
    let radiusCircle ; 
    if (n < 2 * m){ //this conditiion is necessary to process properly   
      radiusCircle = radiusE * n /(2 * m) ;
    } else { // default mode 
      m = 1 ;
      n = 1 ;
      radiusCircle = radiusE / 2 ;
    }
    let perioD = 1;
    if(m == 3 && n == 4 ) {
      perioD = 2;
    } else if (m == 2 && n == 3 || m == 4 && n == 3){
      perioD = 3;
    } 
  
    background(BACK_COLOR) ;   
    translate(widthCanvas/2, heightCanvas/2);
    fill(FILL_COLOR) ; 
    circle(0, 0, 2 * radiusE) ;


    let nameC = '';
    if (m == 2 && n == 1 ||m == 4 && n == 2 ){
      nameC = 'asteroid';
    }
    textSize(20);
    fill(0);
    text(nameC, widthCanvas/2 -100, -heightCanvas/2+120);

    let contactAngle = PI + float(i) * SPEED_RATIO ;
    let centerX = (radiusE - radiusCircle) * cos(contactAngle) ;
    let centerY = (radiusE - radiusCircle) * sin(contactAngle) ;
    
    fill(BACK_COLOR) ; 
    circle(centerX, centerY, 2 * radiusCircle) ;

    let advancedAngle = PI + (1 - 2 * m / n) * float(i) * SPEED_RATIO;
      //
    let movingX = centerX + radiusCircle * cos(advancedAngle) ;
    let movingY = centerY + radiusCircle * sin(advancedAngle) ;
    line(centerX, centerY, movingX, movingY);
    strokeWeight(5);
    point(movingX, movingY);

    for(let j=0 ; j < i ; j++ ){ //draw an arc of hypocycloid
      let tmpAngle=  PI + float(j) * SPEED_RATIO ;
      let tmpadvAngle = PI + ( 1 - 2 * m / n ) * float(j) * SPEED_RATIO ;
      let tmpCenterX =  (radiusE - radiusCircle) * cos(tmpAngle)  ;
      let tmpCenterY =  (radiusE - radiusCircle) * sin(tmpAngle)  ; 
      let eCycloidX = tmpCenterX + radiusCircle * cos(tmpadvAngle) ;
      let eCycloidY = tmpCenterY + radiusCircle * sin(tmpadvAngle) ;
      strokeWeight(3) ;
      point(eCycloidX, eCycloidY) ;
    }
    strokeWeight(1);
    
    // 2 * implies drawing twice 
    if(contactAngle - PI < 2 * perioD * 2 * PI){ // initial condition of contactAngle = PI 
      i++ ;
    }else{
      background(BACK_COLOR) ;
      i=0 ;
    }

  }
  
}

function resetNum () {
  i = 0;
  background(BACK_COLOR) ;
}
