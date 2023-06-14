import 'package:flutter/material.dart';

extension MediaQueryHelper on MediaQueryData {
  bool get isMobile => size.width <= 1100;
}
