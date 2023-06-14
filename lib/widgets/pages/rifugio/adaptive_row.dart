import 'package:flutter/material.dart';
import 'package:monti_pallidi_website/media_query_helper.dart';

class AdaptiveRow extends StatelessWidget {
  final List<Widget> children;

  const AdaptiveRow({
    super.key,
    required this.children,
  });

  @override
  Widget build(BuildContext context) {
    final isMobile = MediaQuery.of(context).isMobile;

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
