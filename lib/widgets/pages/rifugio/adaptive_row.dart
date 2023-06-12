import 'package:flutter/material.dart';

class AdaptiveRow extends StatelessWidget {
  final List<Widget> children;
  final bool isMobile;

  const AdaptiveRow({
    super.key,
    required this.children,
    required this.isMobile,
  });

  @override
  Widget build(BuildContext context) {
    if (!isMobile) {
      return IntrinsicHeight(
        child: Row(
          mainAxisSize: MainAxisSize.max,
          children: children,
        ),
      );
    } else {
      return Column(
        mainAxisSize: MainAxisSize.min,
        children: children
            .map((e) => Row(
                  mainAxisSize: MainAxisSize.max,
                  children: [e],
                ))
            .toList(),
      );
    }
  }
}
