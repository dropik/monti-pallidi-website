import 'package:flutter/material.dart';

extension MediaQueryHelper on MediaQueryData {
  bool get isMobile => size.width <= 1100;
  double get expandedAppBarHeight => !isMobile ? 220 : 150;
  double get collapsedAppBarHeight => !isMobile ? 137 : 93;
}
