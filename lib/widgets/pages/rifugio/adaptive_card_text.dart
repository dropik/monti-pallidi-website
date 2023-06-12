import 'package:flutter/material.dart';

class AdaptiveCardText extends StatelessWidget {
  final bool isMobile;
  final Widget child;

  const AdaptiveCardText({
    super.key,
    required this.isMobile,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    if (!isMobile) {
      return Expanded(child: child);
    } else {
      return child;
    }
  }
}
