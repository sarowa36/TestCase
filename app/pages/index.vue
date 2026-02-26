<template>
    <div class="index">
<h1>Başlamadan önce</h1>
<div>uygulamayı kullanmadan önce nocors/corseverywhere türevi eklentiler yüklemeniz şarttır. Dummyjson cors izni vermediği için bu düzgün sonuç alamazsınız. </div>
<br>
<div>AccessToken yenileme mekanizmasını test etmek için öncelikle "Make invalid AccessToken" ve "Make invalid RefreshToken" butonları ile 2 token'ı da geçersiz kılabilirsiniz. "Test Token Refresh Mechanism" butonuna tıkladığınız taktirde bu tokenların geçersiz olduğu senaryoda yaşanıcak şeyleri gözlemleyebilirsiniz. Takip etmek için konsolu açmanız gerekmektedir. AccessToken'ın geçersiz olduğu için yeni AccessToken üretilip geçersiz AccessToken ile gerçekleştirilen request'in geçerli bir AccessToken ile tekrar oluşturulduğunu göreceksiniz. Eğer RefreshToken'da geçersizse logout yapacaktır.</div>
<br>
<div>components klasöründe her component için ayrı bir klasör oluşturmamın sebebi komponentin kendi içinde komponent barındırdığı durumlarda karmaşayı önlemek </div>
</div>
</template>
<style>
.index {
    padding: 120px;
}
</style>