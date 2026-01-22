<template>
  <view class="content">

    <ui-canvas ref="canvasRef" :width="400" :height="400"></ui-canvas>

  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import type CanvasType from "vislite/types/Canvas";
import { animation } from "vislite";

let canvasRef = ref();
onMounted(function () {

  canvasRef.value.fetch().then((painter: CanvasType) => {

    console.log(painter)
    // painter.config({
    //   fillStyle: "#ff0000"
    // })

    // H5正常
    // 微信小程序真机丢帧严重
    // 支付宝小程序真机正常

    let hasWill = false;
    animation(function (deep) {
      if (hasWill) {
        return;
      }

      painter.config({
        fillStyle: "#ff0000"
      })

      hasWill = true;
      painter.fillArc(100, 100, 60, 100, 0, Math.PI * 2 * deep).draw(false, () => {
        hasWill = false;
      });
    }, 2000);

  });

});
</script>

<style lang="scss" scoped>
.content {}
</style>
