import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

class AdaptiveCardText extends StatelessWidget {
  final Widget child;

  const AdaptiveCardText({
    super.key,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    if (!MediaQuery.of(context).isMobile) {
      return Expanded(child: child);
    } else {
      return child;
    }
  }
}
