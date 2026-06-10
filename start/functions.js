// 名前付きエクスポート(namedExport)
// BMI値を計算する関数
export const calculateBMI = (heightCm,weightKg)=>{
    const heightMeters = heightCm / 100;
    return Math.round(weightKg / (heightMeters * heightMeters) * 100) / 100;
};
// 肥満度値を計算する関数
export const getJudgement = (bmi) =>{
    let judgementText = '';
    if(bmi < 18.5){
        judgementText ='低体重';
    } else if(bmi < 25) {
        judgementText ='普通体重';
    } else {
        judgementText ='肥満';
    }
    return judgementText;
};