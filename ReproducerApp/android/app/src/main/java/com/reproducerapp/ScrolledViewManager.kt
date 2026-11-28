package com.reproducerapp

import com.facebook.react.uimanager.PixelUtil.dpToPx
import com.facebook.react.uimanager.annotations.ReactProp
import com.facebook.react.views.view.ReactViewGroup
import com.facebook.react.views.view.ReactViewManager
import kotlin.math.roundToInt

class ScrolledViewManager : ReactViewManager() {
  override fun getName(): String = "ScrolledView"

  @ReactProp(name = "scrollOffset")
  fun setScrollOffset(view: ReactViewGroup, scrollOffset: Float) {
    view.scrollTo(0, scrollOffset.dpToPx().roundToInt())
  }
}
